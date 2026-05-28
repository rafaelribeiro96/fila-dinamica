import React, { useState, useEffect, useRef } from 'react';
import { useQueue } from '../context/QueueContext';

interface Note {
  id: number;
  lane: number;
  top: number; // percentage from 0 to 100
  active: boolean;
}

interface Particle {
  id: number;
  lane: number;
}

const RhythmGame: React.FC = () => {
  const { highScores, addHighScore, setIsSpotifyMuted } = useQueue();

  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [notes, setNotes] = useState<Note[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  
  // Visual key presses indicators
  const [activeKeys, setActiveKeys] = useState<{ [key: string]: boolean }>({
    a: false,
    s: false,
    d: false
  });

  const [userName, setUserName] = useState<string>('Você');
  const [showSubmitScore, setShowSubmitScore] = useState<boolean>(false);

  const notesIdRef = useRef<number>(0);
  const gameLoopRef = useRef<number | null>(null);
  const spawnIntervalRef = useRef<any | null>(null);
  
  // Dedicated HTML5 Audio Ref for FilaVibe Rhythm Track
  const gameAudioRef = useRef<HTMLAudioElement | null>(null);

  const lanes = [0, 1, 2];
  const laneX = ['16.6%', '50%', '83.3%'];

  // Initialize Game Sound Track (Upbeat High Energy Synthwave Track) on mount
  useEffect(() => {
    gameAudioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
    gameAudioRef.current.loop = true;
    gameAudioRef.current.volume = 0.5;

    return () => {
      if (gameAudioRef.current) {
        gameAudioRef.current.pause();
        gameAudioRef.current = null;
      }
    };
  }, []);

  // Spawn notes at regular interval when game starts
  useEffect(() => {
    if (!gameStarted) {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
      return;
    }

    spawnIntervalRef.current = setInterval(() => {
      const lane = Math.floor(Math.random() * lanes.length);
      const newNote: Note = {
        id: notesIdRef.current++,
        lane,
        top: 0,
        active: true
      };
      setNotes((prev) => [...prev, newNote]);
    }, 1200);

    return () => {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    };
  }, [gameStarted]);

  // Rhythm Game Loop (Updates falling note positions)
  useEffect(() => {
    if (!gameStarted) {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      return;
    }

    const updatePositions = () => {
      setNotes((prevNotes) => {
        return prevNotes
          .map((n) => {
            if (!n.active) return n;

            const nextTop = n.top + 1.2; // Fall speed factor

            // If note falls past the hit-zone without being hit, break combo
            if (nextTop > 95 && n.active) {
              setCombo(0);
              return { ...n, active: false };
            }

            return { ...n, top: nextTop };
          })
          .filter((n) => n.top <= 100); // Remove completely out-of-screen notes
      });

      gameLoopRef.current = requestAnimationFrame(updatePositions);
    };

    gameLoopRef.current = requestAnimationFrame(updatePositions);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameStarted]);

  // Keyboard Event Handlers
  useEffect(() => {
    if (!gameStarted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'a' || key === 's' || key === 'd') {
        setActiveKeys((prev) => ({ ...prev, [key]: true }));
        const lane = key === 'a' ? 0 : key === 's' ? 1 : 2;
        checkHit(lane);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'a' || key === 's' || key === 'd') {
        setActiveKeys((prev) => ({ ...prev, [key]: false }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [notes, combo, score, gameStarted]);

  const checkHit = (lane: number) => {
    setNotes((prevNotes) => {
      // Find the first active note in this lane in the hit-zone (approx top 78 to 93)
      const targetNote = prevNotes.find(
        (n) => n.lane === lane && n.active && n.top >= 75 && n.top <= 94
      );

      if (targetNote) {
        // Spawn Rose Gold hit particles
        const newParticle: Particle = {
          id: Math.random(),
          lane
        };
        setParticles((prev) => [...prev, newParticle]);
        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
        }, 300);

        // Update score and combo
        setScore((prevScore) => prevScore + 10 + combo * 2);
        setCombo((prevCombo) => prevCombo + 1);

        // Mark note hit
        return prevNotes.map((n) => (n.id === targetNote.id ? { ...n, active: false } : n));
      } else {
        // Punish misses
        setCombo(0);
        return prevNotes;
      }
    });
  };

  const startGame = () => {
    setScore(0);
    setCombo(0);
    setNotes([]);
    setGameStarted(true);
    setIsSpotifyMuted(true); // Auto mute background Spotify!
    
    if (gameAudioRef.current) {
      gameAudioRef.current.currentTime = 0;
      gameAudioRef.current.play().catch(err => console.log("Game audio failed:", err));
    }
  };

  const stopGame = () => {
    setGameStarted(false);
    setIsSpotifyMuted(false); // Restore background Spotify!
    setNotes([]);
    
    if (gameAudioRef.current) {
      gameAudioRef.current.pause();
    }
  };

  const handleSubmitScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim() && score > 0) {
      addHighScore(userName, score);
      setShowSubmitScore(false);
      // Reset score
      setScore(0);
      setCombo(0);
    }
  };

  return (
    <div className="w-full flex flex-col space-y-6 text-left">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="material-symbols-outlined text-secondary text-2xl drop-shadow-[0_0_8px_rgba(255,178,188,0.4)]">
            sports_esports
          </span>
          <h2 className="font-montserrat font-extrabold text-2xl tracking-tight text-primary">
            Mode Game
          </h2>
        </div>
        <span className="bg-surface-container-high px-2 py-0.5 border border-outline-variant/30 rounded text-[9px] font-mono tracking-widest text-on-surface-variant uppercase flex items-center gap-1">
          <span className="material-symbols-outlined text-[10px]">keyboard</span>
          TECLADO A, S, D
        </span>
      </div>

      {/* Main Rhythm game Panel */}
      <div className="glass-card p-6 flex flex-col h-[520px] relative border-primary/10 shadow-2xl overflow-hidden justify-between">
        {/* Decorative ambient glowing lines */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_120%,rgba(255,178,188,0.06),transparent)] pointer-events-none"></div>

        {/* Start Game Overlay HUD */}
        {!gameStarted && (
          <div className="absolute inset-0 z-40 bg-surface/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4 drop-shadow-[0_0_15px_rgba(255,178,188,0.6)]">
              music_note
            </span>
            <h3 className="font-montserrat font-extrabold text-lg text-primary mb-2">
              FilaVibe Rhythm Guitar
            </h3>
            <p className="text-on-surface-variant text-xs font-inter mb-6 max-w-xs leading-relaxed">
              Jogue o mini-game Guitar Hero em tempo real. A música de fundo será silenciada automaticamente para que você ouça a batida do jogo!
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3.5 rounded font-montserrat font-bold text-xs bg-primary-container text-surface hover:scale-[1.03] active:scale-95 transition-all shadow-mint-glow uppercase tracking-widest"
            >
              Iniciar Jogo
            </button>
          </div>
        )}

        {/* Score & Combo HUD */}
        <div className="grid grid-cols-2 gap-4 bg-surface-container-low border border-outline-variant/20 rounded-lg p-3 z-10">
          <div className="text-center border-r border-outline-variant/20">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest block font-inter">
              Score
            </span>
            <span className="font-montserrat font-extrabold text-xl text-primary block mt-0.5 tracking-tight">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <div className="text-center">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest block font-inter">
              Combo
            </span>
            <span className={`font-montserrat font-extrabold text-xl block mt-0.5 tracking-tight transition-all duration-200 ${combo > 0 ? 'text-secondary scale-110 drop-shadow-[0_0_8px_rgba(255,178,188,0.4)]' : 'text-on-surface-variant'}`}>
              x{combo}
            </span>
          </div>
        </div>

        {/* Playable Rhythm Track Board */}
        <div className="relative flex-grow bg-surface-container-lowest/80 rounded-lg border border-outline-variant/25 flex flex-col justify-between items-center my-4 overflow-hidden shadow-inner">
          {/* Vertical Lane Divider Lines */}
          <div className="absolute inset-y-0 left-[33.3%] w-[1px] bg-outline-variant/15 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-[33.3%] w-[1px] bg-outline-variant/15 pointer-events-none"></div>
          
          {/* Hit line guide */}
          <div className="absolute bottom-12 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-secondary/25 to-transparent pointer-events-none"></div>

          {/* Falling Notes */}
          <div className="absolute inset-0 pointer-events-none">
            {notes.map((note) => {
              if (!note.active) return null;
              return (
                <div
                  key={note.id}
                  className="note rose-gold-gradient"
                  style={{
                    left: laneX[note.lane],
                    top: `${note.top}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              );
            })}

            {/* Hits particles */}
            {particles.map((p) => (
              <div
                key={p.id}
                className="absolute w-12 h-12 rounded-full bg-secondary opacity-60 blur-md animate-[avatar-bob_0.3s_ease-out_forwards]"
                style={{
                  left: laneX[p.lane],
                  bottom: '40px',
                  transform: 'translateX(-50%)',
                }}
              />
            ))}
          </div>

          {/* Hit indicators / Keyboard zones */}
          <div className="flex justify-around w-full hit-zone mt-auto pb-4 px-2 z-10">
            {lanes.map((lane) => {
              const key = lane === 0 ? 'a' : lane === 1 ? 's' : 'd';
              const isActive = activeKeys[key];
              
              return (
                <div
                  key={lane}
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-montserrat font-extrabold text-sm transition-all duration-100 ${
                    isActive
                      ? 'scale-110 border-primary text-surface bg-secondary shadow-rose-glow'
                      : 'border-outline-variant/50 text-outline-variant bg-[#161a18]/40'
                  }`}
                >
                  {key.toUpperCase()}
                </div>
              );
            })}
          </div>
        </div>

        {/* Submit Score triggers & Quit Controls */}
        <div className="z-10 flex flex-col gap-2">
          {score > 0 && !showSubmitScore ? (
            <div className="flex gap-2">
              <button
                onClick={() => setShowSubmitScore(true)}
                className="flex-grow py-2.5 rounded font-montserrat font-bold text-xs bg-primary-container text-surface hover:scale-[1.03] transition-all uppercase tracking-wider"
              >
                Registrar Recorde
              </button>
              <button
                onClick={stopGame}
                className="px-4 py-2.5 rounded border border-red-400/40 text-red-400 hover:bg-red-400/10 font-montserrat font-bold text-xs uppercase"
              >
                Sair
              </button>
            </div>
          ) : showSubmitScore ? (
            <form onSubmit={handleSubmitScore} className="flex gap-2 animate-fade-in">
              <input
                type="text"
                maxLength={12}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Seu nome..."
                className="flex-1 px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded text-xs text-primary placeholder-on-surface-variant focus:outline-none font-inter"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-secondary text-surface font-montserrat font-bold text-xs rounded uppercase hover:scale-105 active:scale-95 transition-all"
              >
                Enviar
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] text-on-surface-variant font-inter leading-normal flex-1">
                Teclas A, S, D funcionam apenas após iniciar.
              </p>
              <button
                onClick={stopGame}
                className="px-3.5 py-1 text-[9px] rounded border border-outline-variant/40 hover:bg-surface-container-high/40 text-on-surface-variant uppercase font-montserrat font-bold"
              >
                Parar Jogo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Leaderboard panel */}
      <div className="glass-card p-5 border-outline-variant/15 flex flex-col space-y-3">
        <h3 className="font-montserrat font-bold text-xs text-primary tracking-widest uppercase flex items-center gap-1.5 border-b border-outline-variant/10 pb-2">
          <span className="material-symbols-outlined text-xs">leaderboard</span>
          FilaVibe Community High Scores
        </h3>
        <div className="space-y-2">
          {highScores.map((scoreEntry, index) => (
            <div
              key={index}
              className={`flex justify-between items-center text-xs font-inter ${
                scoreEntry.name.includes('Você') ? 'text-primary-container font-semibold' : 'text-on-surface-variant'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="font-bold text-[10px] opacity-60">#{index + 1}</span>
                <span>{scoreEntry.name}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[9px] opacity-40 font-mono">{scoreEntry.date}</span>
                <span className="font-montserrat font-extrabold text-primary">
                  {scoreEntry.score.toLocaleString()} pts
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RhythmGame;
