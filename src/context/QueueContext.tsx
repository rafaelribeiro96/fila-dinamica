import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export interface Show {
  id: string;
  title: string;
  artist: string;
  date: string;
  location: string;
  price: string;
  capacityStatus: string;
  image: string;
}

export interface HighScore {
  name: string;
  score: number;
  date: string;
}

export interface Song {
  title: string;
  artist: string;
  duration: number; // in seconds
  url: string; // Real MP3 audio streaming URL!
}

interface QueueContextType {
  currentScreen: 'catalog' | 'queue' | 'checkout';
  shows: Show[];
  selectedShow: Show | null;
  queuePosition: number;
  queueTotal: number;
  waitTimeMin: number;
  isPlayingAudio: boolean;
  activeSongIndex: number;
  playlist: Song[];
  songProgress: number; // in seconds
  highScores: HighScore[];
  isSpotifyMuted: boolean;
  joinQueue: (showId: string) => void;
  leaveQueue: () => void;
  proceedToCheckout: () => void;
  resetToCatalog: () => void;
  togglePlayAudio: () => void;
  nextSong: () => void;
  prevSong: () => void;
  setSongProgress: (time: number) => void;
  addHighScore: (name: string, score: number) => void;
  simulateQueueStep: () => void;
  setIsSpotifyMuted: (muted: boolean) => void;
  seekSong: (time: number) => void;
}

const QueueContext = createContext<QueueContextType | undefined>(undefined);

// Mock Shows
const MOCK_SHOWS: Show[] = [
  {
    id: 'aether-echoes',
    title: 'Echoes World Tour',
    artist: 'Aether',
    date: '14 Nov 2026',
    location: 'Maracanã, Rio de Janeiro',
    price: 'R$ 450,00',
    capacityStatus: '92% Esgotado',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'neon-beats',
    title: 'Neon Beats Festival',
    artist: 'Vários Artistas',
    date: '28 Dez 2026',
    location: 'Copacabana, Rio de Janeiro',
    price: 'R$ 290,00',
    capacityStatus: 'Alta Procura',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'dark-symphony',
    title: 'Dark Symphony Live',
    artist: 'Obsidian Project',
    date: '08 Jan 2027',
    location: 'Vivo Rio, Rio de Janeiro',
    price: 'R$ 380,00',
    capacityStatus: 'Últimos Ingressos',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80'
  }
];

// Mock Songs with real high-quality SoundHelix streaming URLs
const MOCK_PLAYLIST: Song[] = [
  { 
    title: 'Echoes', 
    artist: 'Aether', 
    duration: 372, 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' 
  },
  { 
    title: 'Luminal Void', 
    artist: 'Aether', 
    duration: 425, 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' 
  },
  { 
    title: 'Rose Horizon', 
    artist: 'Aether', 
    duration: 344, 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' 
  },
  { 
    title: 'Deep Charcoal', 
    artist: 'Aether', 
    duration: 302, 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' 
  }
];

// Initial High Scores
const INITIAL_HIGH_SCORES: HighScore[] = [
  { name: 'Lucas (UFRJ)', score: 980, date: '28/05/2026' },
  { name: 'Ana (MBA)', score: 850, date: '27/05/2026' },
  { name: 'Thiago (Stitch)', score: 720, date: '28/05/2026' },
  { name: 'Bruno (Luminal)', score: 610, date: '26/05/2026' },
  { name: 'Marina (Queue)', score: 500, date: '25/05/2026' }
];

export const QueueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<'catalog' | 'queue' | 'checkout'>('catalog');
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);
  
  // Queue stats
  const [queuePosition, setQueuePosition] = useState<number>(312);
  const [queueTotal] = useState<number>(5000);
  const [waitTimeMin, setWaitTimeMin] = useState<number>(8);

  // Audio player state
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeSongIndex, setActiveSongIndex] = useState<number>(0);
  const [songProgress, setSongProgress] = useState<number>(0);
  const [isSpotifyMuted, setIsSpotifyMuted] = useState<boolean>(false);

  // High Scores leaderboard state
  const [highScores, setHighScores] = useState<HighScore[]>(INITIAL_HIGH_SCORES);

  // Native HTML5 Audio Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize native HTML5 Audio object on mount
  useEffect(() => {
    audioRef.current = new Audio();
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Synchronize native audio state with context states
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const activeSong = MOCK_PLAYLIST[activeSongIndex];

    // Load new URL if changed
    if (audio.src !== activeSong.url) {
      audio.src = activeSong.url;
      audio.load();
    }

    // Handle Volume / Muting
    if (isSpotifyMuted) {
      audio.volume = 0;
    } else {
      audio.volume = 0.4; // Nice background volume level
    }

    // Play or Pause
    if (isPlayingAudio) {
      audio.play().catch((err) => {
        console.log('Audio autoplay blocked by browser sandbox:', err);
      });
    } else {
      audio.pause();
    }
  }, [isPlayingAudio, activeSongIndex, isSpotifyMuted]);

  // Bind Native Audio Time Updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setSongProgress(Math.floor(audio.currentTime));
    };

    const handleEnded = () => {
      nextSong();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeSongIndex]);

  // Dynamic Queue Progression Timer (Decrements position every 10s)
  useEffect(() => {
    let queueInterval: any = null;

    if (currentScreen === 'queue' && queuePosition > 1) {
      queueInterval = setInterval(() => {
        simulateQueueStep();
      }, 10000);
    }

    return () => {
      if (queueInterval) clearInterval(queueInterval);
    };
  }, [currentScreen, queuePosition]);

  const simulateQueueStep = () => {
    setQueuePosition((prev) => {
      if (prev <= 1) return 1;
      
      // Decrement queue position by a random value between 5 and 15
      const decrement = Math.floor(Math.random() * 11) + 5;
      const nextPos = Math.max(1, prev - decrement);

      // Estimate remaining wait time based on position
      const nextWait = Math.max(1, Math.round((nextPos / 312) * 8));
      setWaitTimeMin(nextPos === 1 ? 0 : nextWait);

      return nextPos;
    });
  };

  const joinQueue = (showId: string) => {
    const show = MOCK_SHOWS.find((s) => s.id === showId);
    if (show) {
      setSelectedShow(show);
      setQueuePosition(312);
      setWaitTimeMin(8);
      setCurrentScreen('queue');
      setIsSpotifyMuted(false);
      setIsPlayingAudio(true);
    }
  };

  const leaveQueue = () => {
    setIsPlayingAudio(false);
    setSongProgress(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setCurrentScreen('catalog');
    setSelectedShow(null);
  };

  const proceedToCheckout = () => {
    setIsPlayingAudio(false);
    if (audioRef.current) audioRef.current.pause();
    setCurrentScreen('checkout');
  };

  const resetToCatalog = () => {
    leaveQueue();
  };

  const togglePlayAudio = () => {
    setIsPlayingAudio((prev) => !prev);
  };

  const nextSong = () => {
    setSongProgress(0);
    setActiveSongIndex((prev) => (prev + 1) % MOCK_PLAYLIST.length);
  };

  const prevSong = () => {
    setSongProgress(0);
    setActiveSongIndex((prev) => (prev - 1 + MOCK_PLAYLIST.length) % MOCK_PLAYLIST.length);
  };

  const seekSong = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setSongProgress(Math.floor(time));
    }
  };

  const addHighScore = (name: string, score: number) => {
    const today = new Date();
    const formattedDate = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;
    const newEntry: HighScore = { name, score, date: formattedDate };
    
    setHighScores((prev) => {
      const merged = [...prev, newEntry];
      return merged.sort((a, b) => b.score - a.score).slice(0, 5);
    });
  };

  return (
    <QueueContext.Provider
      value={{
        currentScreen,
        shows: MOCK_SHOWS,
        selectedShow,
        queuePosition,
        queueTotal,
        waitTimeMin,
        isPlayingAudio,
        activeSongIndex,
        playlist: MOCK_PLAYLIST,
        songProgress,
        highScores,
        isSpotifyMuted,
        joinQueue,
        leaveQueue,
        proceedToCheckout,
        resetToCatalog,
        togglePlayAudio,
        nextSong,
        prevSong,
        setSongProgress,
        addHighScore,
        simulateQueueStep,
        setIsSpotifyMuted,
        seekSong
      }}
    >
      {children}
    </QueueContext.Provider>
  );
};

export const useQueue = () => {
  const context = useContext(QueueContext);
  if (context === undefined) {
    throw new Error('useQueue must be used within a QueueProvider');
  }
  return context;
};
