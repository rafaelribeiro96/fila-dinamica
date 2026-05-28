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
  audioVolume: number;
  setAudioVolume: (volume: number) => void;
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

// Real-World Shows
const MOCK_SHOWS: Show[] = [
  {
    id: 'coldplay-spheres',
    title: 'Music of the Spheres Tour',
    artist: 'Coldplay',
    date: '18 Out 2026',
    location: 'Estádio do Morumbi, São Paulo',
    price: 'R$ 580,00',
    capacityStatus: 'Alta Procura',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'the-weeknd-afterhours',
    title: 'After Hours Til Dawn Tour',
    artist: 'The Weeknd',
    date: '22 Nov 2026',
    location: 'Allianz Parque, São Paulo',
    price: 'R$ 650,00',
    capacityStatus: '92% Esgotado',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'alok-infinite',
    title: 'Alok Infinite Experience',
    artist: 'Alok',
    date: '05 Dez 2026',
    location: 'Arena de Pernambuco, Recife',
    price: 'R$ 290,00',
    capacityStatus: 'Últimos Ingressos',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80'
  }
];

// Show-Specific Real Playlists mapped to SoundHelix MP3 URLs
export const SHOW_PLAYLISTS: { [showId: string]: Song[] } = {
  'coldplay-spheres': [
    { title: 'Viva La Vida', artist: 'Coldplay', duration: 242, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { title: 'A Sky Full of Stars', artist: 'Coldplay', duration: 268, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { title: 'Yellow', artist: 'Coldplay', duration: 269, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
  ],
  'the-weeknd-afterhours': [
    { title: 'Blinding Lights', artist: 'The Weeknd', duration: 200, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
    { title: 'Save Your Tears', artist: 'The Weeknd', duration: 215, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    { title: 'Starboy', artist: 'The Weeknd', duration: 230, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' }
  ],
  'alok-infinite': [
    { title: 'Hear Me Now', artist: 'Alok', duration: 192, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
    { title: 'Deep Down', artist: 'Alok', duration: 165, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
    { title: 'Never Let Me Go', artist: 'Alok', duration: 194, url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' }
  ]
};

// Initial High Scores (Fully Professionalized)
const INITIAL_HIGH_SCORES: HighScore[] = [
  { name: 'Lucas S.', score: 980, date: '28/05/2026' },
  { name: 'Ana M.', score: 850, date: '27/05/2026' },
  { name: 'Thiago R.', score: 720, date: '28/05/2026' },
  { name: 'Bruno K.', score: 610, date: '26/05/2026' },
  { name: 'Marina L.', score: 500, date: '25/05/2026' }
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
  const [audioVolume, setAudioVolume] = useState<number>(0.4); // Initial default volume (40%)
  const [playlist, setPlaylist] = useState<Song[]>(SHOW_PLAYLISTS['coldplay-spheres']);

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

    const activeSong = playlist[activeSongIndex] || SHOW_PLAYLISTS['coldplay-spheres'][0];

    // Load new URL if changed
    if (audio.src !== activeSong.url) {
      audio.src = activeSong.url;
      audio.load();
    }

    // Handle Volume / Muting
    if (isSpotifyMuted) {
      audio.volume = 0;
    } else {
      audio.volume = audioVolume;
    }

    // Play or Pause
    if (isPlayingAudio && !isSpotifyMuted) {
      audio.play().catch((err) => {
        console.log('Audio autoplay blocked by browser sandbox:', err);
      });
    } else {
      audio.pause();
    }
  }, [isPlayingAudio, activeSongIndex, isSpotifyMuted, audioVolume, playlist]);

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
  }, [activeSongIndex, playlist]);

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
      const showSongs = SHOW_PLAYLISTS[showId] || SHOW_PLAYLISTS['coldplay-spheres'];
      setPlaylist(showSongs);
      setActiveSongIndex(0);
      setSongProgress(0);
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
    setActiveSongIndex((prev) => (prev + 1) % playlist.length);
  };

  const prevSong = () => {
    setSongProgress(0);
    setActiveSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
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
        playlist,
        songProgress,
        highScores,
        isSpotifyMuted,
        audioVolume,
        setAudioVolume,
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
