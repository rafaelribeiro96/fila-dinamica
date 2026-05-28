import React from 'react';
import { useQueue } from '../context/QueueContext';

// Placeholders for components we will build in Phase 4
import ShowCatalog from './ShowCatalog';
import QueueMonitor from './QueueMonitor';
import MediaHub from './MediaHub';
import RhythmGame from './RhythmGame';
import CheckoutScreen from './CheckoutScreen';

const Layout: React.FC = () => {
  const { currentScreen, leaveQueue } = useQueue();

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-secondary selection:text-surface">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant/20 px-6 py-4 flex items-center justify-between">
        <div 
          onClick={leaveQueue}
          className="flex items-center space-x-3 cursor-pointer group select-none"
          title="Voltar ao Catálogo de Shows"
        >
          {/* Logo Stitch */}
          <span className="material-symbols-outlined text-primary-container text-3xl drop-shadow-[0_0_8px_rgba(170,240,209,0.4)] group-hover:scale-110 transition-transform">
            animation
          </span>
          <span className="font-montserrat font-bold text-2xl tracking-wider text-primary group-hover:text-primary-container transition-colors">
            FILAVIBE
          </span>
        </div>

        {/* Dynamic Nav Actions */}
        {currentScreen === 'queue' && (
          <nav className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => handleNavClick('queue-center')}
              className="text-on-surface hover:text-primary font-montserrat text-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">hourglass_empty</span>
              Fila Status
            </button>
            <button
              onClick={() => handleNavClick('game-left')}
              className="text-on-surface hover:text-primary font-montserrat text-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">sports_esports</span>
              Jogo Modo
            </button>
            <button
              onClick={() => handleNavClick('media-right')}
              className="text-on-surface hover:text-primary font-montserrat text-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">music_note</span>
              Music Player
            </button>
            <button
              onClick={() => handleNavClick('video-right')}
              className="text-on-surface hover:text-primary font-montserrat text-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">play_circle</span>
              Video Feed
            </button>
          </nav>
        )}

        {/* Academic Context Badge */}
        <div className="flex items-center space-x-4">
          <div className="bg-surface-container-high border border-outline-variant/30 rounded-full px-4 py-1 flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse shadow-[0_0_8px_rgba(170,240,209,0.6)]"></span>
            <span className="text-xs font-montserrat font-semibold tracking-wide text-on-surface">
              Conexão Segura SSL
            </span>
          </div>

          {currentScreen === 'queue' && (
            <button
              onClick={leaveQueue}
              className="px-3.5 py-1 text-xs border border-red-400/40 hover:bg-red-400/10 text-red-400 rounded transition-all font-montserrat font-semibold uppercase tracking-wider"
            >
              Sair
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 py-6 flex flex-col justify-start">
        {currentScreen === 'catalog' && <ShowCatalog />}

        {currentScreen === 'checkout' && <CheckoutScreen />}

        {currentScreen === 'queue' && (
          <>
            {/* Desktop modular 3-column layout */}
            <div className="hidden lg:grid grid-cols-[320px_1fr_380px] gap-6 w-full items-start">
              {/* Left Column (Rhythm Game) */}
              <aside id="game-left" className="sticky top-24 w-full">
                <RhythmGame />
              </aside>

              {/* Center Column (Animated Queue Grid) */}
              <section id="queue-center" className="w-full min-h-[600px] flex flex-col">
                <QueueMonitor />
              </section>

              {/* Right Column (Spotify / YouTube Media Hub) */}
              <aside id="media-right" className="sticky top-24 w-full">
                <MediaHub />
              </aside>
            </div>

            {/* Mobile dynamic single-column stack */}
            <div className="flex lg:hidden flex-col space-y-6 w-full">
              {/* Positional Status is inside QueueMonitor, which handles the main card */}
              <QueueMonitor />

              {/* Media Player Widgets */}
              <MediaHub />

              {/* Rhythm Game Widget */}
              <RhythmGame />
            </div>
          </>
        )}
      </main>

      {/* Universal Footer */}
      <footer className="w-full bg-surface-dim/30 border-t border-outline-variant/10 px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-on-surface-variant font-inter">
        <div>
          <span>© 2026 FilaVibe. Todos os direitos reservados.</span>
        </div>
        <div className="flex space-x-6 mt-2 md:mt-0 font-montserrat font-semibold">
          <span>Parceiro Oficial de Bilhetagem</span>
          <span>Suporte 24/7</span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
