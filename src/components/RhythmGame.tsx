import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useQueue } from '../context/QueueContext';
import {
  SONGS,
  LANE_COLORS,
  TIMING,
  DIFFICULTY_CONFIG,
  type SongBeatmap,
  type BeatNote,
  type Difficulty,
  type NoteLane,
} from '../data/beatmaps';

// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────
interface ActiveNote {
  id: number;
  lane: NoteLane;
  targetTime: number;   // ms when it should be hit
  yPercent: number;     // 0 = top, 100 = bottom of track
  hit: boolean;
  missed: boolean;
}

interface HitFeedback {
  id: number;
  lane: NoteLane;
  type: 'perfect' | 'great' | 'good' | 'ok' | 'miss';
  x: number;
}

type GamePhase = 'menu' | 'playing' | 'paused' | 'result';

interface GameResult {
  score: number;
  maxCombo: number;
  perfect: number;
  great: number;
  good: number;
  ok: number;
  miss: number;
  total: number;
  rank: string;
  accuracy: number;
}

// ─────────────────────────────────────────
// Web Audio — Synthesized Hit Sound
// ─────────────────────────────────────────
function createAudioContext(): AudioContext {
  return new (window.AudioContext || (window as any).webkitAudioContext)();
}

function playHitSound(ctx: AudioContext, type: 'perfect' | 'great' | 'good' | 'ok' | 'miss', lane: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'perfect') {
    const freqs = [880, 1046, 1318, 1567];
    osc.frequency.value = freqs[lane] || 880;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.12);
  } else if (type === 'great') {
    const freqs = [770, 920, 1150, 1380];
    osc.frequency.value = freqs[lane] || 770;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.10);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.10);
  } else if (type === 'good') {
    const freqs = [660, 784, 1046, 1175];
    osc.frequency.value = freqs[lane] || 660;
    osc.type = 'triangle';
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } else if (type === 'ok') {
    const freqs = [550, 650, 850, 950];
    osc.frequency.value = freqs[lane] || 550;
    osc.type = 'triangle';
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.07);
  } else {
    // miss — low thud
    osc.frequency.value = 80;
    osc.type = 'sawtooth';
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  }
}

// ─────────────────────────────────────────
// Rank Calculation
// ─────────────────────────────────────────
function calcRank(accuracy: number): string {
  if (accuracy >= 0.95) return 'S';
  if (accuracy >= 0.85) return 'A';
  if (accuracy >= 0.70) return 'B';
  if (accuracy >= 0.60) return 'C';
  if (accuracy >= 0.50) return 'D';
  return 'F';
}

const RANK_COLORS: Record<string, string> = {
  S: '#f59e0b', A: '#22c55e', B: '#3b82f6', C: '#a855f7', D: '#f97316', F: '#ef4444'
};

// ─────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────
const RhythmGame: React.FC = () => {
  const { highScores, addHighScore, setIsSpotifyMuted } = useQueue();

  // ── Phase & Selection ──────────────────
  const [phase, setPhase] = useState<GamePhase>('menu');
  const [selectedSong, setSelectedSong] = useState<SongBeatmap>(SONGS[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('medium');

  // ── Game State ─────────────────────────
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [hp, setHp] = useState(0.6);
  const [activeNotes, setActiveNotes] = useState<ActiveNote[]>([]);
  const [hitFeedbacks, setHitFeedbacks] = useState<HitFeedback[]>([]);
  const [pressedKeys, setPressedKeys] = useState<Record<string, boolean>>({ a: false, s: false, d: false, f: false });
  const [songTimeSec, setSongTimeSec] = useState(0);
  const [result, setResult] = useState<GameResult | null>(null);
  const [screenShake, setScreenShake] = useState(false);

  // ── Refs ───────────────────────────────
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noteIdRef = useRef(0);
  const feedbackIdRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);        // performance.now() when game started
  const pausedAtRef = useRef<number>(0);          // ms into song when paused
  const pendingNotesRef = useRef<BeatNote[]>([]); // notes not yet spawned
  const spawnedNotesRef = useRef<Set<number>>(new Set()); // indices spawned
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const hpRef = useRef(0.6);
  const perfRef = useRef({ perfect: 0, great: 0, good: 0, ok: 0, miss: 0, total: 0 });
  const diffConfigRef = useRef(DIFFICULTY_CONFIG[selectedDifficulty]);
  const activeNotesRef = useRef<ActiveNote[]>([]);
  const gamePhaseRef = useRef<GamePhase>('menu');
  const songDurationRef = useRef(selectedSong.duration);

  // Sync refs to state for performance-critical paths
  const syncActiveNotes = (notes: ActiveNote[]) => {
    activeNotesRef.current = notes;
    setActiveNotes([...notes]);
  };

  // ─────────────────────────────────────
  // Note Fall Calculation
  // Track is 600px tall. Notes spawn at -40px. Hit zone at bottom 80px.
  // Speed is now perfectly controlled via travelTimeMs per difficulty.
  // ─────────────────────────────────────
  const HIT_ZONE_Y = 88;           // % — where hit zone starts

  function noteYPercent(targetTimeMs: number, nowMs: number): number {
    // How far in the future/past is this note?
    // At exactly targetTimeMs, the note should be at HIT_ZONE_Y%
    const msUntilHit = targetTimeMs - nowMs;
    const totalTravelMs = travelTimeMs();
    const y = HIT_ZONE_Y - (msUntilHit / totalTravelMs) * HIT_ZONE_Y;
    return y;
  }

  function travelTimeMs(): number {
    // Time for note to travel from top (0%) to hit zone (HIT_ZONE_Y%)
    return diffConfigRef.current.travelTimeMs;
  }

  // ─────────────────────────────────────
  // Game Loop
  // ─────────────────────────────────────
  const gameLoop = useCallback(() => {
    if (gamePhaseRef.current !== 'playing') return;

    const nowMs = performance.now() - startTimeRef.current;
    const spawnAhead = travelTimeMs();

    // ── Spawn new notes that should appear now ──
    const pending = pendingNotesRef.current;
    const toSpawn: BeatNote[] = [];
    const remaining: BeatNote[] = [];

    for (const note of pending) {
      if (note.time - spawnAhead <= nowMs) {
        toSpawn.push(note);
      } else {
        remaining.push(note);
      }
    }
    pendingNotesRef.current = remaining;

    // ── Update positions of existing notes ──
    let updated = activeNotesRef.current.map(note => ({
      ...note,
      yPercent: noteYPercent(note.targetTime, nowMs)
    }));

    // ── Add newly spawned notes ──
    for (const beat of toSpawn) {
      const y = noteYPercent(beat.time, nowMs);
      updated.push({
        id: noteIdRef.current++,
        lane: beat.lane,
        targetTime: beat.time,
        yPercent: y,
        hit: false,
        missed: false,
      });
    }

    // ── Miss notes that passed the zone ──
    const diffCfg = diffConfigRef.current;
    const missedNotes = updated.filter(n => !n.hit && !n.missed && n.yPercent > HIT_ZONE_Y + 8);
    if (missedNotes.length > 0) {
      missedNotes.forEach(() => {
        comboRef.current = 0;
        hpRef.current = Math.max(0, hpRef.current - diffCfg.hpDrainPerMiss);
        perfRef.current.miss++;
        perfRef.current.total++;
      });

      setCombo(0);
      setHp(hpRef.current);
      setMultiplier(1);
      triggerShake();

      updated = updated.map(n =>
        !n.hit && !n.missed && n.yPercent > HIT_ZONE_Y + 8
          ? { ...n, missed: true }
          : n
      );
    }

    // ── Remove notes that are fully off screen ──
    updated = updated.filter(n => n.yPercent < 110);

    syncActiveNotes(updated);

    // ── Update song time ──
    setSongTimeSec(Math.floor(nowMs / 1000));

    // ── HP bar update ──
    setHp(hpRef.current);

    // ── Game Over? ──
    if (hpRef.current <= 0) {
      endGame(true);
      return;
    }

    // ── Song ended? ──
    if (nowMs / 1000 > songDurationRef.current + 2) {
      endGame(false);
      return;
    }

    rafRef.current = requestAnimationFrame(gameLoop);
  }, []);

  // ─────────────────────────────────────
  // Hit Detection
  // ─────────────────────────────────────
  const checkHit = useCallback((lane: NoteLane) => {
    if (gamePhaseRef.current !== 'playing') return;

    const nowMs = performance.now() - startTimeRef.current;
    const notes = activeNotesRef.current;

    // Find closest note in this lane within timing window (TIMING.ok is the maximum margin)
    const candidates = notes.filter(
      n => !n.hit && !n.missed && n.lane === lane && Math.abs(n.targetTime - nowMs) <= TIMING.ok
    );
    if (candidates.length === 0) {
      // Pressed with no note nearby (ghost-click) — reset combo, DO NOT drain HP!
      comboRef.current = 0;
      setCombo(0);
      setMultiplier(1);
      return;
    }

    // Closest note in time
    const best = candidates.reduce((a, b) =>
      Math.abs(a.targetTime - nowMs) < Math.abs(b.targetTime - nowMs) ? a : b
    );
    const diff = Math.abs(best.targetTime - nowMs);

    let hitType: 'perfect' | 'great' | 'good' | 'ok' = 'ok';
    let pts = 0;
    const mult = multiplier;

    if (diff <= TIMING.perfect) {
      hitType = 'perfect';
      pts = 100 * mult;
    } else if (diff <= TIMING.great) {
      hitType = 'great';
      pts = 80 * mult;
    } else if (diff <= TIMING.good) {
      hitType = 'good';
      pts = 50 * mult;
    } else {
      hitType = 'ok';
      pts = 30 * mult;
    }

    // Update refs immediately for game loop
    comboRef.current++;
    if (comboRef.current > maxComboRef.current) maxComboRef.current = comboRef.current;
    hpRef.current = Math.min(1, hpRef.current + diffConfigRef.current.hpGainPerHit);
    scoreRef.current += pts;
    perfRef.current[hitType]++;
    perfRef.current.total++;

    const newMultiplier = comboRef.current >= 30 ? 8
      : comboRef.current >= 20 ? 4
      : comboRef.current >= 10 ? 2
      : 1;

    // Mark note as hit
    const updated = activeNotesRef.current.map(n =>
      n.id === best.id ? { ...n, hit: true } : n
    );
    syncActiveNotes(updated);

    setScore(scoreRef.current);
    setCombo(comboRef.current);
    setMultiplier(newMultiplier);

    showFeedback(lane, hitType);
    if (audioCtxRef.current) playHitSound(audioCtxRef.current, hitType, lane);
  }, [multiplier]);

  const showFeedback = (lane: NoteLane, type: 'perfect' | 'great' | 'good' | 'ok' | 'miss') => {
    const fb: HitFeedback = {
      id: feedbackIdRef.current++,
      lane,
      type,
      x: (lane / 3) * 100,
    };
    setHitFeedbacks(prev => [...prev, fb]);
    setTimeout(() => {
      setHitFeedbacks(prev => prev.filter(f => f.id !== fb.id));
    }, 500);
  };

  const triggerShake = () => {
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 250);
  };

  // ─────────────────────────────────────
  // End Game
  // ─────────────────────────────────────
  const endGame = useCallback((gameOver: boolean) => {
    if (gamePhaseRef.current === 'result') return;
    gamePhaseRef.current = 'result';
    setPhase('result');

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (audioRef.current) audioRef.current.pause();
    setIsSpotifyMuted(false);

    const p = perfRef.current;
    const accuracy = p.total > 0
      ? (p.perfect * 1.0 + p.great * 0.8 + p.good * 0.6 + p.ok * 0.4) / p.total
      : 0;
    const rank = gameOver ? 'F' : calcRank(accuracy);

    const r: GameResult = {
      score: scoreRef.current,
      maxCombo: maxComboRef.current,
      perfect: p.perfect,
      great: p.great,
      good: p.good,
      ok: p.ok,
      miss: p.miss,
      total: p.total,
      rank,
      accuracy,
    };
    setResult(r);
  }, []);

  // ─────────────────────────────────────
  // Start Game
  // ─────────────────────────────────────
  const startGame = () => {
    // Reset all state
    const diffCfg = DIFFICULTY_CONFIG[selectedDifficulty];
    diffConfigRef.current = diffCfg;
    songDurationRef.current = selectedSong.duration;
    scoreRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    hpRef.current = diffCfg.initialHp;
    perfRef.current = { perfect: 0, great: 0, good: 0, ok: 0, miss: 0, total: 0 };
    spawnedNotesRef.current = new Set();
    pendingNotesRef.current = [...selectedSong.difficulties[selectedDifficulty]];
    activeNotesRef.current = [];
    gamePhaseRef.current = 'playing';

    setScore(0);
    setCombo(0);
    setMultiplier(1);
    setHp(diffCfg.initialHp);
    setActiveNotes([]);
    setHitFeedbacks([]);
    setSongTimeSec(0);
    setResult(null);
    setPhase('playing');
    setIsSpotifyMuted(true);

    // Start audio
    if (!audioCtxRef.current) {
      audioCtxRef.current = createAudioContext();
    } else if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    if (audioRef.current) {
      audioRef.current.src = selectedSong.audioUrl;
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.6;
      audioRef.current.play().catch(() => {});
    }

    startTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(gameLoop);
  };

  const pauseGame = () => {
    if (gamePhaseRef.current !== 'playing') return;
    gamePhaseRef.current = 'paused';
    setPhase('paused');
    pausedAtRef.current = performance.now() - startTimeRef.current;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (audioRef.current) audioRef.current.pause();
  };

  const resumeGame = () => {
    if (gamePhaseRef.current !== 'paused') return;
    gamePhaseRef.current = 'playing';
    setPhase('playing');
    // Adjust start time so elapsed continues from where we paused
    startTimeRef.current = performance.now() - pausedAtRef.current;
    if (audioRef.current) {
      audioRef.current.currentTime = pausedAtRef.current / 1000;
      audioRef.current.play().catch(() => {});
    }
    rafRef.current = requestAnimationFrame(gameLoop);
  };

  const returnToMenu = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (audioRef.current) audioRef.current.pause();
    setIsSpotifyMuted(false);
    gamePhaseRef.current = 'menu';
    setPhase('menu');
    setActiveNotes([]);
    setHitFeedbacks([]);
  };

  // ─────────────────────────────────────
  // Audio Setup
  // ─────────────────────────────────────
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = 'auto';
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // ─────────────────────────────────────
  // Keyboard Handling
  // ─────────────────────────────────────
  useEffect(() => {
    const KEY_MAP: Record<string, NoteLane> = { a: 0, s: 1, d: 2, f: 3 };

    const handleDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (key === 'escape') {
        if (gamePhaseRef.current === 'playing') pauseGame();
        else if (gamePhaseRef.current === 'paused') resumeGame();
        return;
      }
      if (key in KEY_MAP) {
        setPressedKeys(prev => ({ ...prev, [key]: true }));
        checkHit(KEY_MAP[key]);
      }
    };

    const handleUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key in KEY_MAP) {
        setPressedKeys(prev => ({ ...prev, [key]: false }));
      }
    };

    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, [checkHit]);

  // ─────────────────────────────────────
  // Submit Score
  // ─────────────────────────────────────
  const [playerName, setPlayerName] = useState('Jogador');
  const [scoreSubmitted, setScoreSubmitted] = useState(false);

  const submitScore = () => {
    if (result && playerName.trim()) {
      addHighScore(playerName, result.score);
      setScoreSubmitted(true);
    }
  };

  // ─────────────────────────────────────
  // Format helpers
  // ─────────────────────────────────────
  const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // ─────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────
  return (
    <div className="w-full flex flex-col space-y-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between gap-1.5 select-none">
        <div className="flex items-center space-x-1.5 min-w-0">
          <span className="material-symbols-outlined text-secondary text-xl drop-shadow-[0_0_8px_rgba(255,178,188,0.4)] shrink-0">
            sports_esports
          </span>
          <h2 className="font-montserrat font-extrabold text-base tracking-tight text-primary truncate leading-none">
            FilaVibe Guitar
          </h2>
        </div>
        <span className="bg-surface-container-high px-1.5 py-0.5 border border-outline-variant/30 rounded text-[8px] font-mono tracking-wider text-on-surface-variant uppercase shrink-0">
          A · S · D · F
        </span>
      </div>

      {/* ── MENU SCREEN ── */}
      {phase === 'menu' && (
        <div className="glass-card p-6 flex flex-col gap-5">
          <div className="text-center mb-1">
            <div className="text-4xl mb-2">🎸</div>
            <h3 className="font-montserrat font-extrabold text-xl text-primary">Selecione a Música</h3>
            <p className="text-on-surface-variant text-xs font-inter mt-1">Pressione A, S, D, F para tocar no ritmo</p>
          </div>

          {/* Song List */}
          <div className="grid gap-2">
            {SONGS.map(song => (
              <button
                key={song.id}
                onClick={() => setSelectedSong(song)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-200 text-left ${
                  selectedSong.id === song.id
                    ? 'border-primary/50 bg-surface-container shadow-lg scale-[1.01]'
                    : 'border-outline-variant/20 bg-surface-container-lowest/40 hover:border-outline-variant/40'
                }`}
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: song.color, boxShadow: `0 0 8px ${song.color}` }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-montserrat font-bold text-sm text-primary truncate">{song.title}</span>
                    <span className="text-[9px] font-mono text-on-surface-variant opacity-60">{song.bpm} BPM</span>
                  </div>
                  <div className="text-[11px] text-on-surface-variant font-inter">
                    {song.artist} · {song.genre} · {fmtTime(song.duration)}
                  </div>
                </div>
                {selectedSong.id === song.id && (
                  <span className="material-symbols-outlined text-sm" style={{ color: song.color }}>check_circle</span>
                )}
              </button>
            ))}
          </div>

          {/* Difficulty */}
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2 font-inter">Dificuldade</p>
            <div className="grid grid-cols-4 gap-2">
              {(Object.keys(DIFFICULTY_CONFIG) as Difficulty[]).map(diff => {
                const cfg = DIFFICULTY_CONFIG[diff];
                return (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`py-2.5 rounded-lg border text-center transition-all duration-200 ${
                      selectedDifficulty === diff
                        ? 'border-current font-bold scale-105 shadow-lg'
                        : 'border-outline-variant/30 hover:border-outline-variant/50'
                    }`}
                    style={selectedDifficulty === diff ? { borderColor: cfg.color, color: cfg.color, background: `${cfg.color}18` } : {}}
                  >
                    <div className="text-sm">{cfg.emoji}</div>
                    <div className="text-[9px] font-montserrat font-bold mt-0.5">{cfg.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start button */}
          <button
            onClick={startGame}
            className="w-full py-4 rounded-xl font-montserrat font-extrabold text-sm uppercase tracking-widest transition-all duration-200 hover:scale-[1.02] active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${selectedSong.color}, ${selectedSong.color}99)`,
              color: '#fff',
              boxShadow: `0 0 25px ${selectedSong.color}55`,
            }}
          >
            🎸 Iniciar Jogo
          </button>
        </div>
      )}

      {/* ── PLAYING / PAUSED SCREEN ── */}
      {(phase === 'playing' || phase === 'paused') && (
        <div className={`flex flex-col gap-3 ${screenShake ? 'animate-[shake_0.25s_ease-in-out]' : ''}`}>
          {/* HUD Row */}
          <div className="glass-card px-2.5 py-2 flex items-center justify-around gap-1">
            {/* Score */}
            <div className="flex-1 text-center border-r border-outline-variant/15 last:border-r-0 min-w-0">
              <div className="text-[8px] uppercase font-bold tracking-widest text-on-surface-variant font-inter truncate">Score</div>
              <div className="font-montserrat font-extrabold text-sm text-primary leading-none mt-0.5 truncate">
                {score.toLocaleString()}
              </div>
            </div>
            {/* Combo */}
            <div className="flex-1 text-center border-r border-outline-variant/15 last:border-r-0 min-w-0">
              <div className="text-[8px] uppercase font-bold tracking-widest text-on-surface-variant font-inter truncate">Combo</div>
              <div className={`font-montserrat font-extrabold text-sm leading-none mt-0.5 transition-all truncate ${
                combo > 0 ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : 'text-on-surface-variant'
              }`}>
                x{combo}
              </div>
            </div>
            {/* Multiplier */}
            <div className="flex-1 text-center border-r border-outline-variant/15 last:border-r-0 min-w-0">
              <div className="text-[8px] uppercase font-bold tracking-widest text-on-surface-variant font-inter truncate">Mult</div>
              <div className="font-montserrat font-extrabold text-sm text-secondary leading-none mt-0.5 truncate">
                ×{multiplier}
              </div>
            </div>
            {/* Time */}
            <div className="flex-1 text-center min-w-0">
              <div className="text-[8px] uppercase font-bold tracking-widest text-on-surface-variant font-inter truncate">Tempo</div>
              <div className="font-mono text-xs text-on-surface-variant leading-none mt-0.5 truncate">
                {fmtTime(songTimeSec)}
              </div>
            </div>
          </div>

          {/* HP Bar */}
          <div className="flex items-center gap-2 px-1">
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest font-inter flex-shrink-0">HP</span>
            <div className="flex-1 h-2.5 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/20">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{
                  width: `${hp * 100}%`,
                  background: hp > 0.5 ? '#22c55e' : hp > 0.25 ? '#eab308' : '#ef4444',
                  boxShadow: hp > 0.5 ? '0 0 8px #22c55e88' : hp > 0.25 ? '0 0 8px #eab30888' : '0 0 8px #ef444488',
                }}
              />
            </div>
            <span className="text-[10px] font-mono text-on-surface-variant">{Math.round(hp * 100)}%</span>
          </div>

          {/* Track Area */}
          <div
            className="glass-card relative overflow-hidden border-outline-variant/20"
            style={{ height: '520px' }}
          >
            {/* Song info overlay top */}
            <div className="absolute top-0 left-0 right-0 flex justify-between px-3 py-2 z-20 pointer-events-none">
              <div className="text-[10px] font-montserrat font-bold text-primary opacity-70">
                🎵 {selectedSong.title}
              </div>
              <div className="text-[10px] font-mono text-on-surface-variant opacity-50">
                {DIFFICULTY_CONFIG[selectedDifficulty].emoji} {DIFFICULTY_CONFIG[selectedDifficulty].label}
              </div>
            </div>

            {/* Lane Backgrounds */}
            <div className="absolute inset-0 flex">
              {LANE_COLORS.map((lane, i) => (
                <div
                  key={i}
                  className="flex-1 border-r border-outline-variant/10 last:border-r-0 transition-all duration-75"
                  style={{
                    background: pressedKeys[['a','s','d','f'][i]]
                      ? `${lane.bg}18`
                      : 'transparent',
                  }}
                />
              ))}
            </div>

            {/* Perspective track lines */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
              {[0.25, 0.5, 0.75].map((pos) => (
                <div
                  key={pos}
                  className="absolute inset-x-0"
                  style={{
                    top: `${pos * 100}%`,
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, #fff, transparent)',
                  }}
                />
              ))}
            </div>

            {/* Falling Notes */}
            {activeNotes.map(note => {
              if (note.hit || note.missed || note.yPercent < -5) return null;
              const lc = LANE_COLORS[note.lane];
              const laneWidth = 25; // 4 lanes = 25% each
              const centerX = laneWidth * note.lane + laneWidth / 2;
              return (
                <div
                  key={note.id}
                  className="absolute transition-none"
                  style={{
                    left: `${centerX}%`,
                    top: `${note.yPercent}%`,
                    transform: 'translate(-50%, -50%)',
                    width: '44px',
                    height: '22px',
                    borderRadius: '11px',
                    background: `linear-gradient(135deg, ${lc.bg}ff, ${lc.bg}99)`,
                    boxShadow: `0 0 18px ${lc.glow}, 0 0 6px ${lc.glow}`,
                    border: `2px solid ${lc.bg}`,
                    zIndex: 30,
                  }}
                />
              );
            })}

            {/* Hit Feedback Text */}
            {hitFeedbacks.map(fb => {
              const laneWidth = 25;
              const centerX = laneWidth * fb.lane + laneWidth / 2;
              return (
                <div
                  key={fb.id}
                  className="absolute z-50 pointer-events-none animate-[feedbackPop_0.5s_ease-out_forwards]"
                  style={{
                    left: `${centerX}%`,
                    bottom: '110px',
                    transform: 'translateX(-50%)',
                    color: fb.type === 'perfect' ? '#f59e0b' : fb.type === 'great' ? '#c084fc' : fb.type === 'good' ? '#22c55e' : fb.type === 'ok' ? '#38bdf8' : '#ef4444',
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 900,
                    fontSize: fb.type === 'perfect' ? '14px' : fb.type === 'great' ? '13px' : fb.type === 'good' ? '12px' : '11px',
                    textShadow: fb.type === 'perfect'
                      ? '0 0 14px rgba(245,158,11,0.9)'
                      : fb.type === 'great'
                      ? '0 0 11px rgba(192,132,252,0.8)'
                      : fb.type === 'good'
                      ? '0 0 9px rgba(34,197,94,0.7)'
                      : fb.type === 'ok'
                      ? '0 0 8px rgba(56,189,248,0.7)'
                      : '0 0 10px rgba(239,68,68,0.8)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {fb.type === 'perfect' ? '★ PERFECT' : fb.type === 'great' ? '✦ GREAT' : fb.type === 'good' ? '✓ GOOD' : fb.type === 'ok' ? '👍 OK' : '✗ MISS'}
                </div>
              );
            })}

            {/* Hit Zone Line */}
            <div
              className="absolute inset-x-0 pointer-events-none z-20"
              style={{ top: `${HIT_ZONE_Y}%` }}
            >
              <div
                className="h-[2px] w-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                }}
              />
            </div>

            {/* Key Buttons (Hit Zone) */}
            <div className="absolute inset-x-0 z-30 flex" style={{ top: `${HIT_ZONE_Y + 2}%` }}>
              {LANE_COLORS.map((lc, i) => {
                const key = ['a','s','d','f'][i];
                const isPressed = pressedKeys[key];
                return (
                  <div
                    key={i}
                    className="flex-1 flex justify-center items-center"
                  >
                    <div
                      className="transition-all duration-75"
                      style={{
                        width: '48px',
                        height: '28px',
                        borderRadius: '14px',
                        border: `3px solid ${lc.bg}`,
                        background: isPressed ? lc.bg : `${lc.bg}22`,
                        boxShadow: isPressed ? `0 0 20px ${lc.glow}, 0 0 40px ${lc.glow}55` : `0 0 8px ${lc.glow}44`,
                        transform: isPressed ? 'scale(1.15)' : 'scale(1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 900,
                        fontSize: '13px',
                        color: isPressed ? '#fff' : lc.bg,
                        letterSpacing: '0.05em',
                      }}
                    >
                      {key.toUpperCase()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Lane labels bottom */}
            <div className="absolute inset-x-0 bottom-2 z-30 flex pointer-events-none">
              {LANE_COLORS.map((lc, i) => (
                <div key={i} className="flex-1 flex justify-center">
                  <span
                    className="text-[8px] font-bold font-mono opacity-40"
                    style={{ color: lc.bg }}
                  >
                    {lc.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Pause overlay */}
            {phase === 'paused' && (
              <div className="absolute inset-0 z-50 bg-surface/90 backdrop-blur-md flex flex-col items-center justify-center gap-4">
                <span className="material-symbols-outlined text-5xl text-secondary">pause_circle</span>
                <h3 className="font-montserrat font-extrabold text-xl text-primary">Pausado</h3>
                <div className="flex gap-3">
                  <button
                    onClick={resumeGame}
                    className="px-6 py-2.5 rounded-lg bg-primary-container text-surface font-montserrat font-bold text-xs uppercase tracking-wider hover:scale-105 active:scale-95 transition-all"
                  >
                    Continuar
                  </button>
                  <button
                    onClick={returnToMenu}
                    className="px-6 py-2.5 rounded-lg border border-outline-variant/40 text-on-surface-variant font-montserrat font-bold text-xs uppercase hover:bg-surface-container/40 transition-all"
                  >
                    Sair
                  </button>
                </div>
                <p className="text-[10px] text-on-surface-variant font-inter">ESC para continuar</p>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <button
              onClick={phase === 'playing' ? pauseGame : resumeGame}
              className="flex-1 py-2.5 rounded-lg border border-outline-variant/30 text-on-surface-variant font-montserrat font-bold text-xs uppercase hover:bg-surface-container/40 transition-all"
            >
              {phase === 'playing' ? '⏸ Pausar' : '▶ Continuar'}
            </button>
            <button
              onClick={returnToMenu}
              className="px-4 py-2.5 rounded-lg border border-red-400/30 text-red-400 font-montserrat font-bold text-xs uppercase hover:bg-red-400/10 transition-all"
            >
              ✕ Sair
            </button>
          </div>
        </div>
      )}

      {/* ── RESULT SCREEN ── */}
      {phase === 'result' && result && (
        <div className="glass-card p-6 flex flex-col items-center gap-4 animate-[fadeSlideIn_0.4s_ease-out]">
          {/* Rank */}
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center font-montserrat font-black text-5xl shadow-2xl border-4"
            style={{
              color: RANK_COLORS[result.rank],
              borderColor: RANK_COLORS[result.rank],
              background: `${RANK_COLORS[result.rank]}18`,
              boxShadow: `0 0 40px ${RANK_COLORS[result.rank]}55`,
            }}
          >
            {result.rank}
          </div>

          <div className="text-center">
            <h3 className="font-montserrat font-extrabold text-2xl text-primary">{selectedSong.title}</h3>
            <p className="text-on-surface-variant text-xs font-inter">{selectedSong.artist} · {DIFFICULTY_CONFIG[selectedDifficulty].label}</p>
          </div>

          {/* Score */}
          <div className="text-center">
            <div className="font-montserrat font-black text-4xl text-primary">{result.score.toLocaleString()}</div>
            <div className="text-[11px] text-on-surface-variant font-inter">pontos</div>
          </div>

          {/* Stats Grid */}
          <div className="w-full grid grid-cols-2 gap-3">
            <div className="bg-surface-container-lowest rounded-lg p-3 text-center border border-outline-variant/15">
              <div className="text-[9px] uppercase tracking-widest text-on-surface-variant font-bold font-inter">Precisão</div>
              <div className="font-montserrat font-extrabold text-xl text-primary mt-0.5">
                {(result.accuracy * 100).toFixed(1)}%
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-3 text-center border border-outline-variant/15">
              <div className="text-[9px] uppercase tracking-widest text-on-surface-variant font-bold font-inter">Max Combo</div>
              <div className="font-montserrat font-extrabold text-xl text-primary mt-0.5">x{result.maxCombo}</div>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-2 mt-1">
            <div className="rounded-lg p-2 text-center border" style={{ borderColor: '#f59e0b44', background: '#f59e0b11' }}>
              <div className="text-[8px] uppercase tracking-widest font-bold font-inter" style={{ color: '#f59e0b' }}>Perfect</div>
              <div className="font-montserrat font-bold text-lg mt-0.5" style={{ color: '#f59e0b' }}>{result.perfect}</div>
            </div>
            <div className="rounded-lg p-2 text-center border" style={{ borderColor: '#c084fc44', background: '#c084fc11' }}>
              <div className="text-[8px] uppercase tracking-widest font-bold font-inter" style={{ color: '#c084fc' }}>Great</div>
              <div className="font-montserrat font-bold text-lg mt-0.5" style={{ color: '#c084fc' }}>{result.great}</div>
            </div>
            <div className="rounded-lg p-2 text-center border" style={{ borderColor: '#22c55e44', background: '#22c55e11' }}>
              <div className="text-[8px] uppercase tracking-widest font-bold font-inter" style={{ color: '#22c55e' }}>Good</div>
              <div className="font-montserrat font-bold text-lg mt-0.5" style={{ color: '#22c55e' }}>{result.good}</div>
            </div>
            <div className="rounded-lg p-2 text-center border" style={{ borderColor: '#38bdf844', background: '#38bdf811' }}>
              <div className="text-[8px] uppercase tracking-widest font-bold font-inter" style={{ color: '#38bdf8' }}>OK</div>
              <div className="font-montserrat font-bold text-lg mt-0.5" style={{ color: '#38bdf8' }}>{result.ok}</div>
            </div>
            <div className="rounded-lg p-2 text-center border col-span-2" style={{ borderColor: '#ef444444', background: '#ef444411' }}>
              <div className="text-[8px] uppercase tracking-widest font-bold font-inter" style={{ color: '#ef4444' }}>Miss</div>
              <div className="font-montserrat font-bold text-lg mt-0.5" style={{ color: '#ef4444' }}>{result.miss}</div>
            </div>
          </div>

          {/* Submit Score */}
          {!scoreSubmitted ? (
            <div className="w-full flex gap-2">
              <input
                type="text"
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                maxLength={12}
                placeholder="Seu nome..."
                className="flex-1 px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-lg text-xs text-primary placeholder-on-surface-variant focus:outline-none focus:border-primary/40 font-inter"
              />
              <button
                onClick={submitScore}
                className="px-4 py-2 rounded-lg font-montserrat font-bold text-xs uppercase tracking-wider transition-all hover:scale-105 active:scale-95"
                style={{ background: RANK_COLORS[result.rank], color: '#fff' }}
              >
                Salvar
              </button>
            </div>
          ) : (
            <div className="text-xs text-green-400 font-inter">✓ Recorde salvo!</div>
          )}

          <div className="flex gap-3 w-full">
            <button
              onClick={startGame}
              className="flex-1 py-3 rounded-xl font-montserrat font-bold text-sm uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-95"
              style={{ background: selectedSong.color, color: '#fff', boxShadow: `0 0 20px ${selectedSong.color}44` }}
            >
              🔄 Jogar de Novo
            </button>
            <button
              onClick={returnToMenu}
              className="flex-1 py-3 rounded-xl border border-outline-variant/30 text-on-surface-variant font-montserrat font-bold text-sm uppercase tracking-wider hover:bg-surface-container/40 transition-all"
            >
              🎵 Menu
            </button>
          </div>
        </div>
      )}

      {/* ── LEADERBOARD ── */}
      <div className="glass-card p-5 border-outline-variant/15 flex flex-col space-y-3">
        <h3 className="font-montserrat font-bold text-xs text-primary tracking-widest uppercase flex items-center gap-1.5 border-b border-outline-variant/10 pb-2">
          <span className="material-symbols-outlined text-xs">leaderboard</span>
          FilaVibe High Scores
        </h3>
        <div className="space-y-2">
          {highScores.length === 0 && (
            <p className="text-xs text-on-surface-variant font-inter opacity-60">Nenhum recorde ainda. Seja o primeiro!</p>
          )}
          {highScores.map((entry, index) => (
            <div
              key={index}
              className="flex justify-between items-center text-xs font-inter"
            >
              <div className="flex items-center space-x-2">
                <span className="font-bold text-[10px] opacity-50 w-4">#{index + 1}</span>
                <span className={index === 0 ? 'text-yellow-400 font-bold' : 'text-on-surface-variant'}>{entry.name}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[9px] opacity-40 font-mono">{entry.date}</span>
                <span className="font-montserrat font-extrabold text-primary">{entry.score.toLocaleString()} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RhythmGame;
