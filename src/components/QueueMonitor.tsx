import React from 'react';
import { useQueue } from '../context/QueueContext';

const QueueMonitor: React.FC = () => {
  const {
    selectedShow,
    queuePosition,
    queueTotal,
    waitTimeMin,
    proceedToCheckout,
    leaveQueue
  } = useQueue();

  if (!selectedShow) return null;

  // Calculate queue progress percentage
  // Since starting place is 312, progress is based on how close we are to 1.
  const progressPercent = Math.min(100, Math.max(0, ((312 - queuePosition) / 311) * 100));

  // Pre-generate an array of mock avatars surrounding the user.
  // The user's avatar is at index 4 (center of a 3x3 grid or a nice layout).
  const avatars = [
    { id: 1, posOffset: -12, animClass: 'avatar-animated-1' },
    { id: 2, posOffset: -7, animClass: 'avatar-animated-2' },
    { id: 3, posOffset: -3, animClass: 'avatar-animated-3' },
    { id: 4, posOffset: 0, isUser: true, animClass: 'avatar-animated-4' }, // THE USER
    { id: 5, posOffset: 4, animClass: 'avatar-animated-1' },
    { id: 6, posOffset: 8, animClass: 'avatar-animated-2' },
    { id: 7, posOffset: 15, animClass: 'avatar-animated-3' },
    { id: 8, posOffset: 23, animClass: 'avatar-animated-4' },
    { id: 9, posOffset: 31, animClass: 'avatar-animated-1' }
  ];

  // SVG representation of a premium minimalist 3D avatar with glows
  const renderAvatarSVG = (isUser: boolean, animClass: string) => {
    const glowClass = isUser ? 'drop-shadow-[0_0_12px_rgba(170,240,209,0.7)]' : 'drop-shadow-[0_0_4px_rgba(251,255,250,0.1)]';

    return (
      <svg
        className={`w-16 h-16 ${glowClass} ${animClass} transition-all duration-300`}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head Sphere */}
        <circle cx="32" cy="20" r="12" fill={`url(#head-grad-${isUser ? 'user' : 'other'})`} />
        {/* Body Capsule with 3D slope */}
        <path
          d="M12 50C12 40.0589 20.0589 32 30 32H34C43.9411 32 52 40.0589 52 50V54H12V50Z"
          fill={`url(#body-grad-${isUser ? 'user' : 'other'})`}
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="head-grad-user" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbfffa" />
            <stop offset="50%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#2a6f57" />
          </linearGradient>
          <linearGradient id="head-grad-other" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bfc9c2" />
            <stop offset="100%" stopColor="#323633" />
          </linearGradient>
          
          <linearGradient id="body-grad-user" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#00513b" />
          </linearGradient>
          <linearGradient id="body-grad-other" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#323633" />
            <stop offset="100%" stopColor="#191c1a" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div className="w-full flex flex-col space-y-6 text-left">
      {/* Title Header */}
      <div>
        <h2 className="font-montserrat font-extrabold text-2xl tracking-tight text-primary">
          FilaVibe: Fila Virtual Inteligente
        </h2>
        <p className="text-xs text-on-surface-variant font-inter uppercase tracking-widest mt-0.5">
          Fila Virtual Inteligente para compra de ingressos
        </p>
      </div>

      {/* Main Waitroom Queue Canvas Box */}
      <div className="glass-card p-6 md:p-8 flex flex-col space-y-8 relative overflow-hidden border-primary/10 shadow-2xl">
        {/* Decorative Grid Mesh Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(170,240,209,0.06),transparent)] pointer-events-none"></div>

        {/* Dynamic Positional Status Display (Seu Lugar) */}
        <div className="bg-surface-container-low/60 rounded-xl p-6 border border-outline-variant/20 relative z-10 flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-primary-container font-montserrat font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container pulse-glow-chip"></span>
                Seu Lugar na Fila
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-montserrat font-extrabold text-primary">
                  {queuePosition === 1 ? 'Sua Vez!' : `#${queuePosition}`}
                </span>
                <span className="text-xs text-on-surface-variant">
                  de {queueTotal} pessoas
                </span>
              </div>
            </div>

            <div className="space-y-1 text-left md:text-right">
              <span className="text-[10px] text-on-surface-variant font-inter tracking-widest uppercase block">
                Tempo Estimado
              </span>
              <span className="text-2xl font-montserrat font-extrabold text-secondary tracking-tight">
                {queuePosition === 1 ? 'Disponível' : `${waitTimeMin} min`}
              </span>
            </div>
          </div>

          {/* Progress Bar (Thin 4px with Mint Green gradient and a glow trailing the tip) */}
          <div className="w-full space-y-1.5">
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-primary-container/40 to-primary-container rounded-full transition-all duration-1000 relative shadow-mint-glow"
                style={{ width: `${progressPercent}%` }}
              >
                {/* Glowing tail dot */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-container shadow-[0_0_10px_#aaf0d1]"></div>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-semibold">
              <span>Aguardando</span>
              <span>Pronto para Compra</span>
            </div>
          </div>
        </div>

        {/* Intelligent Avatar Flow Grid (The Animated Queue) */}
        <div className="relative bg-surface-container-low/40 rounded-xl p-8 border border-outline-variant/10 min-h-[220px] flex items-center justify-center overflow-hidden">
          {/* Subtle connecting lines */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent pointer-events-none"></div>
          
          <div className="grid grid-cols-3 gap-x-8 gap-y-6 relative z-10 w-full max-w-lg mx-auto">
            {avatars.map((av) => {
              const currentPlace = queuePosition + av.posOffset;
              
              // Only render if place is greater than 0
              if (currentPlace <= 0) return <div key={av.id} className="w-16 h-16"></div>;

              return (
                <div
                  key={av.id}
                  className="flex flex-col items-center group relative cursor-pointer"
                >
                  {/* Floating tooltip on hover */}
                  <div className="absolute -top-12 z-30 scale-0 group-hover:scale-100 bg-[#212423] border border-outline-variant/30 text-primary text-[10px] font-bold py-1.5 px-3 rounded shadow-xl transition-all duration-200 pointer-events-none w-24 text-center font-montserrat tracking-wide">
                    {av.isUser ? 'Você' : `Posição: #${currentPlace}`}
                  </div>

                  {/* Render Avatar */}
                  {renderAvatarSVG(!!av.isUser, av.animClass)}

                  {/* User Label / Position chip */}
                  {av.isUser ? (
                    <span className="mt-2.5 bg-primary-container text-surface text-[9px] font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase font-montserrat pulse-glow-chip">
                      Você
                    </span>
                  ) : (
                    <span className="mt-2.5 text-on-surface-variant/70 text-[9px] font-bold font-inter tracking-wide">
                      #{currentPlace}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Waitroom CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 relative z-10">
          <button
            onClick={leaveQueue}
            className="flex-1 py-3.5 border border-outline-variant/50 hover:bg-surface-container-high/60 text-on-surface font-montserrat font-bold text-xs uppercase tracking-widest rounded transition-all active:scale-95 text-center"
          >
            Desistir / Sair da Fila
          </button>
          
          <button
            onClick={proceedToCheckout}
            disabled={queuePosition > 1}
            className={`flex-1 py-3.5 rounded font-montserrat font-bold text-xs uppercase tracking-widest text-center transition-all duration-300 ${
              queuePosition <= 1
                ? 'bg-primary-container text-surface hover:scale-105 active:scale-95 shadow-mint-glow hover:shadow-[0_0_20px_rgba(170,240,209,0.4)]'
                : 'bg-surface-container-highest text-on-surface-variant/40 border border-outline-variant/10 cursor-not-allowed'
            }`}
          >
            Comprar Ingressos
          </button>
        </div>
      </div>

      {/* Show Details Summary card */}
      <div className="glass-card p-5 border-outline-variant/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <img
            className="w-12 h-12 object-cover rounded border border-outline-variant/30"
            alt={selectedShow.title}
            src={selectedShow.image}
          />
          <div className="text-left">
            <span className="text-[10px] text-secondary font-bold font-montserrat uppercase tracking-wider block">
              RESERVANDO INGRESSO PARA:
            </span>
            <h4 className="font-montserrat font-bold text-sm text-primary leading-tight">
              {selectedShow.title}
            </h4>
            <p className="text-[11px] font-inter text-on-surface-variant mt-0.5">
              {selectedShow.artist} • {selectedShow.location}
            </p>
          </div>
        </div>
        <div className="text-left md:text-right w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 md:pl-4 border-outline-variant/10 flex justify-between md:flex-col gap-1">
          <span className="text-[10px] uppercase font-bold tracking-widest">Preço Unidade:</span>
          <span className="text-primary font-montserrat font-extrabold text-sm">{selectedShow.price}</span>
        </div>
      </div>
    </div>
  );
};

export default QueueMonitor;
