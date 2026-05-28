// ============================================================
// FilaVibe Guitar Hero — Beatmaps Data
// Notes are synchronized to audio BPM. Each note has:
//   time: ms from song start when note should be HIT
//   lane: 0=A, 1=S, 2=D, 3=F
// ============================================================

export type NoteLane = 0 | 1 | 2 | 3;

export interface BeatNote {
  time: number;   // ms from song start (when it should be hit)
  lane: NoteLane;
}

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface SongBeatmap {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  audioUrl: string;
  duration: number; // seconds
  genre: string;
  color: string;   // accent color for UI
  difficulties: Record<Difficulty, BeatNote[]>;
}

// ─────────────────────────────────────────
// BPM Beat Generator Utility
// Creates a beatmap from a pattern + BPM
// ─────────────────────────────────────────
function generateBeats(
  bpm: number,
  durationSec: number,
  pattern: NoteLane[],
  subdivisions: number = 1,       // 1=quarter, 2=eighth, 4=sixteenth
  offsetMs: number = 500
): BeatNote[] {
  const msPerBeat = (60 / bpm) * 1000;
  const msPerNote = msPerBeat / subdivisions;
  const totalMs = durationSec * 1000;
  const notes: BeatNote[] = [];
  let t = offsetMs;
  let patternIdx = 0;

  while (t < totalMs - 1000) {
    notes.push({ time: Math.round(t), lane: pattern[patternIdx % pattern.length] });
    t += msPerNote;
    patternIdx++;
  }
  return notes;
}

function generateEasyBeats(bpm: number, durationSec: number): BeatNote[] {
  // Simple half notes (every 2 beats), 2-lane pattern for super easy gameplay
  return generateBeats(bpm, durationSec, [0, 2, 0, 1, 2, 1, 0, 2], 0.5, 600);
}

function generateMediumBeats(bpm: number, durationSec: number): BeatNote[] {
  // Relaxed intermediate rhythm, 3-lane pattern for enjoyable medium gameplay
  return generateBeats(bpm, durationSec, [0, 2, 1, 3, 0, 1, 2, 3, 1, 0], 1.2, 500);
}

function generateHardBeats(bpm: number, durationSec: number): BeatNote[] {
  // Mix of eighth and sixteenth notes, all 4 lanes
  const base = generateBeats(bpm, durationSec, [0, 1, 2, 3, 2, 1, 0, 3, 1, 2, 0, 3], 2, 400);
  // Extra hits every 4 bars for challenge
  const msPerBeat = (60 / bpm) * 1000;
  const extras: BeatNote[] = [];
  for (let t = msPerBeat * 4 + 400; t < durationSec * 1000 - 1000; t += msPerBeat * 2) {
    extras.push({ time: Math.round(t + msPerBeat * 0.5), lane: (Math.floor(t / 1000) % 4) as NoteLane });
  }
  return [...base, ...extras].sort((a, b) => a.time - b.time);
}

function generateExpertBeats(bpm: number, durationSec: number): BeatNote[] {
  // Sixteenth notes + rapid fills, all 4 lanes
  const base = generateBeats(bpm, durationSec, [0, 1, 2, 3, 1, 0, 3, 2, 0, 2, 1, 3, 2, 0, 3, 1], 4, 300);
  return base;
}

// ─────────────────────────────────────────
// Song 1 — Neon Rush (Synthwave, 128 BPM)
// ─────────────────────────────────────────
const NEON_RUSH_DURATION = 180;
const neonRushBpm = 128;

// Hand-crafted key section at 0:30-0:50 to match the melody drop
const neonRushCustomMedium: BeatNote[] = (() => {
  const base = generateMediumBeats(neonRushBpm, NEON_RUSH_DURATION);
  // Add a dramatic fill around the 30s mark (simulated chorus)
  const fill: BeatNote[] = [
    { time: 30000, lane: 0 }, { time: 30234, lane: 1 }, { time: 30468, lane: 2 },
    { time: 30703, lane: 3 }, { time: 31000, lane: 0 }, { time: 31234, lane: 3 },
  ];
  return [...base, ...fill].sort((a, b) => a.time - b.time);
})();

// ─────────────────────────────────────────
// Song Library (5 Songs)
// ─────────────────────────────────────────
export const SONGS: SongBeatmap[] = [
  {
    id: 'neon-rush',
    title: 'Neon Rush',
    artist: 'Cybervibe',
    bpm: 128,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: NEON_RUSH_DURATION,
    genre: 'Synthwave',
    color: '#a855f7',
    difficulties: {
      easy:   generateEasyBeats(128, NEON_RUSH_DURATION),
      medium: neonRushCustomMedium,
      hard:   generateHardBeats(128, NEON_RUSH_DURATION),
      expert: generateExpertBeats(128, NEON_RUSH_DURATION),
    }
  },
  {
    id: 'electric-storm',
    title: 'Electric Storm',
    artist: 'ThunderRiff',
    bpm: 140,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 200,
    genre: 'Rock',
    color: '#ef4444',
    difficulties: {
      easy:   generateEasyBeats(140, 200),
      medium: generateMediumBeats(140, 200),
      hard:   generateHardBeats(140, 200),
      expert: generateExpertBeats(140, 200),
    }
  },
  {
    id: 'midnight-drive',
    title: 'Midnight Drive',
    artist: 'Nocturnix',
    bpm: 120,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 210,
    genre: 'Electronic',
    color: '#06b6d4',
    difficulties: {
      easy:   generateEasyBeats(120, 210),
      medium: generateMediumBeats(120, 210),
      hard:   generateHardBeats(120, 210),
      expert: generateExpertBeats(120, 210),
    }
  },
  {
    id: 'thunder-strike',
    title: 'Thunder Strike',
    artist: 'IronFist',
    bpm: 160,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 195,
    genre: 'Metal',
    color: '#f97316',
    difficulties: {
      easy:   generateEasyBeats(160, 195),
      medium: generateMediumBeats(160, 195),
      hard:   generateHardBeats(160, 195),
      expert: generateExpertBeats(160, 195),
    }
  },
  {
    id: 'galaxy-groove',
    title: 'Galaxy Groove',
    artist: 'CosmicFunk',
    bpm: 110,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 220,
    genre: 'Funk',
    color: '#22c55e',
    difficulties: {
      easy:   generateEasyBeats(110, 220),
      medium: generateMediumBeats(110, 220),
      hard:   generateHardBeats(110, 220),
      expert: generateExpertBeats(110, 220),
    }
  }
];

// Lane visual config (Guitar Hero style colors)
export const LANE_COLORS = [
  { bg: '#16a34a', glow: 'rgba(34,197,94,0.8)',  key: 'A', name: 'Verde'    },
  { bg: '#dc2626', glow: 'rgba(239,68,68,0.8)',   key: 'S', name: 'Vermelho' },
  { bg: '#ca8a04', glow: 'rgba(234,179,8,0.8)',   key: 'D', name: 'Amarelo'  },
  { bg: '#1d4ed8', glow: 'rgba(59,130,246,0.8)',  key: 'F', name: 'Azul'     },
];

// Timing windows in ms (generous margins so that it feels extremely professional, satisfying and responsive)
export const TIMING = {
  perfect: 60,
  great: 130,
  good: 210,
  ok: 290,
};

export const DIFFICULTY_CONFIG: Record<Difficulty, {
  label: string;
  speed: number;          // px per frame multiplier
  travelTimeMs: number;   // Time for note to travel from top (0%) to hit zone (88%)
  hpDrainPerMiss: number; // HP lost per miss (0–1)
  hpGainPerHit: number;   // HP gained per hit (0–1)
  initialHp: number;      // Starting HP (0–1)
  color: string;
  emoji: string;
}> = {
  easy:   { label: 'Fácil',    speed: 3,   travelTimeMs: 2900, hpDrainPerMiss: 0.02, hpGainPerHit: 0.02, initialHp: 0.8, color: '#22c55e', emoji: '🟢' },
  medium: { label: 'Médio',    speed: 6,   travelTimeMs: 2400, hpDrainPerMiss: 0.05, hpGainPerHit: 0.015, initialHp: 0.7, color: '#eab308', emoji: '🟡' },
  hard:   { label: 'Difícil',  speed: 9,   travelTimeMs: 1400, hpDrainPerMiss: 0.09, hpGainPerHit: 0.008, initialHp: 0.6, color: '#f97316', emoji: '🟠' },
  expert: { label: 'Expert',   speed: 13,  travelTimeMs: 950,  hpDrainPerMiss: 0.14, hpGainPerHit: 0.005, initialHp: 0.5, color: '#ef4444', emoji: '🔴' },
};
