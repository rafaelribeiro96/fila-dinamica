import React from 'react';
import { useQueue } from '../context/QueueContext';

const CheckoutScreen: React.FC = () => {
  const { selectedShow, resetToCatalog } = useQueue();

  if (!selectedShow) return null;

  // Generate a random ticket hash for immersive detail
  const ticketCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}-UFRJ`;

  return (
    <div className="w-full max-w-lg mx-auto py-12 px-4 animate-fade-in">
      <div className="glass-card p-8 border-primary-container/20 shadow-mint-glow text-center relative overflow-hidden flex flex-col items-center">
        {/* Background ambient glow glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-primary-container/10 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-secondary/10 blur-3xl"></div>

        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-primary-container/20 border border-primary-container flex items-center justify-center text-primary-container pulse-glow-chip mb-6">
          <span className="material-symbols-outlined text-4xl font-bold">check_circle</span>
        </div>

        <h2 className="font-montserrat font-extrabold text-3xl tracking-tight mb-2 text-primary">
          Compra Confirmada!
        </h2>
        <p className="text-on-surface-variant text-sm mb-8 font-inter max-w-sm">
          Seu ingresso foi gerado com sucesso. Prepare-se para viver a melhor experiência musical!
        </p>

        {/* Ticket Mockup */}
        <div className="w-full bg-[#181a19] border border-outline-variant/30 rounded-lg overflow-hidden mb-8 shadow-2xl relative">
          {/* Ticket top border style cutouts */}
          <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#101412] border-r border-outline-variant/30 -translate-y-1/2"></div>
          <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#101412] border-l border-outline-variant/30 -translate-y-1/2"></div>

          {/* Ticket Header */}
          <div className="bg-[#212423] p-4 border-b border-dashed border-outline-variant/30 text-left flex justify-between items-center">
            <span className="font-montserrat text-xs tracking-widest uppercase font-bold text-primary-container">
              Ingresso Oficial
            </span>
            <span className="font-montserrat text-xs text-on-surface-variant">
              {ticketCode}
            </span>
          </div>

          {/* Ticket Body */}
          <div className="p-6 text-left space-y-4">
            <div>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider block font-inter mb-0.5">
                Evento
              </span>
              <h3 className="font-montserrat text-xl font-bold text-primary leading-tight">
                {selectedShow.title}
              </h3>
              <p className="text-secondary text-sm font-semibold mt-0.5 font-montserrat">
                {selectedShow.artist}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-on-surface-variant uppercase tracking-wider block font-inter mb-0.5">
                  Data
                </span>
                <span className="text-sm font-semibold text-primary font-montserrat">
                  {selectedShow.date}
                </span>
              </div>
              <div>
                <span className="text-xs text-on-surface-variant uppercase tracking-wider block font-inter mb-0.5">
                  Setor
                </span>
                <span className="text-sm font-semibold text-primary font-montserrat">
                  Pista Premium
                </span>
              </div>
            </div>

            <div>
              <span className="text-xs text-on-surface-variant uppercase tracking-wider block font-inter mb-0.5">
                Local
              </span>
              <span className="text-sm text-primary font-inter">
                {selectedShow.location}
              </span>
            </div>
          </div>

          {/* Ticket Academic Stamp */}
          <div className="bg-[#1f2221] px-6 py-3 border-t border-outline-variant/20 flex justify-between items-center text-[10px] text-on-surface-variant">
            <span>MBA Software Engineering - UFRJ</span>
            <span className="font-bold text-primary">VALOR: {selectedShow.price}</span>
          </div>
        </div>

        {/* Catalog Return CTA */}
        <button
          onClick={resetToCatalog}
          className="w-full py-3.5 rounded font-montserrat font-bold text-sm bg-primary-container text-surface hover:scale-105 active:scale-95 transition-all duration-200 shadow-mint-glow hover:shadow-[0_0_20px_rgba(170,240,209,0.3)]"
        >
          Voltar para o Catálogo
        </button>
      </div>
    </div>
  );
};

export default CheckoutScreen;
