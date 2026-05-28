import React, { useState } from 'react';
import { useQueue } from '../context/QueueContext';

const MediaHub: React.FC = () => {
  const {
    isPlayingAudio,
    activeSongIndex,
    playlist,
    songProgress,
    togglePlayAudio,
    nextSong,
    prevSong
  } = useQueue();

  const [showBioModal, setShowBioModal] = useState<boolean>(false);

  const activeSong = playlist[activeSongIndex];

  // Helper to format time in mm:ss
  const formatTime = (timeInSecs: number) => {
    const mins = Math.floor(timeInSecs / 60);
    const secs = timeInSecs % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const activeProgressPercent = (songProgress / activeSong.duration) * 100;

  return (
    <div className="w-full flex flex-col space-y-6 text-left relative">
      {/* Title */}
      <div>
        <h2 className="font-montserrat font-extrabold text-2xl tracking-tight text-primary">
          While You Wait
        </h2>
        <p className="text-xs text-on-surface-variant font-inter uppercase tracking-widest mt-0.5">
          Playlist da Banda Curada & Vídeos
        </p>
      </div>

      {/* Spotify Concept Music Player */}
      <div className="glass-card p-6 flex flex-col space-y-4 relative border-primary/10 shadow-2xl">
        <div className="flex space-x-4 items-center">
          {/* Album cover art */}
          <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-outline-variant/30 shadow-lg relative group">
            <img
              alt="Album Cover"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80"
            />
            {isPlayingAudio && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                {/* Active audio visualizer animation waves */}
                <div className="flex space-x-1 items-end h-6">
                  <div className="w-1 bg-primary-container animate-[avatar-bob_1.2s_infinite_ease-in-out_delay-100] h-3"></div>
                  <div className="w-1 bg-primary-container animate-[avatar-bob_0.8s_infinite_ease-in-out_delay-200] h-5"></div>
                  <div className="w-1 bg-primary-container animate-[avatar-bob_1.0s_infinite_ease-in-out_delay-300] h-4"></div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center text-left">
            <h4 className="font-montserrat font-extrabold text-base text-primary leading-tight">
              {activeSong.title}
            </h4>
            <button
              onClick={() => setShowBioModal(true)}
              className="text-primary-container hover:text-primary hover:underline text-xs font-semibold mt-1 tracking-wider text-left transition-colors font-montserrat flex items-center gap-1"
            >
              {activeSong.artist}
              <span className="material-symbols-outlined text-xs">info</span>
            </button>
          </div>
        </div>

        {/* Timeline Progress Bar */}
        <div className="space-y-1">
          <div className="w-full h-1 bg-surface-container-highest rounded-full relative overflow-hidden">
            <div
              className="h-full bg-primary-container transition-all duration-300 relative shadow-mint-glow"
              style={{ width: `${activeProgressPercent}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-primary-container rounded-full shadow-[0_0_8px_#aaf0d1]"></div>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-on-surface-variant font-semibold font-inter">
            <span>{formatTime(songProgress)}</span>
            <span>{formatTime(activeSong.duration)}</span>
          </div>
        </div>

        {/* Music Player Action Buttons */}
        <div className="flex justify-center items-center space-x-6 pt-1">
          <button
            onClick={prevSong}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-2xl active:scale-90"
          >
            skip_previous
          </button>
          <button
            onClick={togglePlayAudio}
            className="w-12 h-12 rounded-full rose-gold-button flex items-center justify-center shadow-rose-glow active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-2xl text-surface font-bold">
              {isPlayingAudio ? 'pause' : 'play_arrow'}
            </span>
          </button>
          <button
            onClick={nextSong}
            className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-2xl active:scale-90"
          >
            skip_next
          </button>
        </div>
      </div>

      {/* YouTube Concept Live Video Feed */}
      <div id="video-right" className="glass-card rounded-xl overflow-hidden border-primary/10 shadow-2xl flex flex-col">
        <div className="relative aspect-video w-full bg-black">
          {/* Active YouTube live embed */}
          <iframe
            className="w-full h-full border-none"
            src="https://www.youtube.com/embed/5qap5aO4i9A?autoplay=0&mute=1&controls=1"
            title="Live Performance Clip"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="p-4 text-left">
          <h4 className="font-montserrat font-bold text-sm text-primary line-clamp-2 leading-tight">
            Live Performance Clip: Echoes World Tour 2024
          </h4>
          <p className="text-[10px] text-on-surface-variant font-inter mt-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
            Stitch Official • 12K Assistindo
          </p>
        </div>
      </div>

      {/* Interactive Fictional Artist Bio Overlay Modal */}
      {showBioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="glass-card max-w-sm w-full p-6 border-primary-container/20 text-center relative flex flex-col items-center">
            <button
              onClick={() => setShowBioModal(false)}
              className="absolute top-4 right-4 text-on-surface hover:text-primary material-symbols-outlined"
            >
              close
            </button>
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-container mb-4">
              <img
                alt="Artist Bio"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=100&q=80"
              />
            </div>
            <h3 className="font-montserrat font-extrabold text-lg text-primary mb-1">
              Aether
            </h3>
            <span className="text-[10px] text-secondary font-bold font-montserrat uppercase tracking-widest block mb-4">
              Synth-Wave & Techno Project
            </span>
            <p className="text-on-surface-variant text-xs font-inter leading-relaxed text-center mb-6">
              Aether é um projeto de música eletrônica que combina paisagens sonoras cinemáticas futuristas com batidas techno pesadas de sintetizador analógico. Seus shows ao vivo contam com painéis de LED 3D imersivos e shows de laser de alta tecnologia que conquistaram arenas globais.
            </p>
            <button
              onClick={() => setShowBioModal(false)}
              className="px-6 py-2.5 rounded font-montserrat font-bold text-xs bg-primary-container text-surface hover:scale-105 active:scale-95 transition-all shadow-mint-glow uppercase"
            >
              Voltar ao Waitroom
            </button>
          </div>
        </div>
      )}

      {/* Immersive Virtual Pit Premium Card */}
      <div className="rose-gold-gradient rounded-xl p-5 text-surface flex items-center justify-between shadow-rose-glow hover:scale-[1.02] transition-transform duration-300 select-none">
        <div className="text-left">
          <h4 className="font-montserrat font-extrabold text-sm tracking-tight text-surface">
            Virtual Fan Pit
          </h4>
          <p className="text-[10px] text-surface/85 font-inter font-medium tracking-wide mt-0.5">
            Acesso exclusivo antecipado aos fãs da UFRJ
          </p>
        </div>
        <span className="material-symbols-outlined text-surface font-extrabold">
          arrow_forward
        </span>
      </div>
    </div>
  );
};

export default MediaHub;
