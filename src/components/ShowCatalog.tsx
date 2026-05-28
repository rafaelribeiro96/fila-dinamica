import React, { useState } from 'react';
import { useQueue } from '../context/QueueContext';

const ShowCatalog: React.FC = () => {
  const { shows, joinQueue } = useQueue();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'todos' | 'aether' | 'festival' | 'obsidian'>('todos');

  // Filter shows based on search term and category filter
  const filteredShows = shows.filter((show) => {
    const matchesSearch =
      show.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      show.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeFilter === 'todos' ||
      (activeFilter === 'aether' && show.artist === 'Aether') ||
      (activeFilter === 'festival' && show.artist === 'Vários Artistas') ||
      (activeFilter === 'obsidian' && show.artist === 'Obsidian Project');

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full flex flex-col space-y-12 animate-fade-in">
      {/* Featured Concert Hero Section */}
      <section className="relative group w-full h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-primary/10">
        {/* Background Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10"></div>
        
        {/* Cinematic Stage Image */}
        <img
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          alt="Nexus Arena Concert Stage"
          src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80"
        />

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full md:w-3/4 flex flex-col items-start text-left">
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-primary-container/20 text-primary-container px-3 py-1 rounded-full text-xs font-montserrat font-bold border border-primary-container/30 flex items-center gap-1.5 pulse-glow-chip">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
              EM ALTA AGORA
            </span>
            <span className="text-on-surface-variant text-xs font-montserrat font-semibold uppercase tracking-wider">
              Aether Apresenta
            </span>
          </div>

          <h1 className="font-montserrat font-extrabold text-4xl md:text-5xl text-primary mb-3 leading-tight tracking-tight">
            Echoes World Tour
          </h1>
          <p className="text-on-surface-variant text-sm md:text-base mb-6 max-w-xl font-inter">
            Prepare-se para uma jornada sensorial revolucionária no Rio de Janeiro. Entre na fila de espera inteligente exclusiva para o evento eletrônico mais aguardado do ano.
          </p>

          <div className="flex flex-wrap gap-4 items-center w-full">
            <button
              onClick={() => joinQueue('aether-echoes')}
              className="rose-gold-button px-8 py-3.5 flex items-center gap-2 text-sm tracking-wider uppercase"
            >
              Entrar na Fila
              <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
            </button>
            <div className="flex flex-col text-left pl-2">
              <span className="text-on-surface-variant text-[10px] uppercase font-bold tracking-wider font-inter">
                LOCAL
              </span>
              <span className="text-primary text-sm font-bold font-montserrat">
                Maracanã, Rio de Janeiro
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Search and Filters */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-4 w-full">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {(['todos', 'aether', 'festival', 'obsidian'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-xs font-montserrat font-bold rounded-full transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-primary-container text-surface shadow-mint-glow'
                  : 'bg-surface-container-low text-on-surface hover:text-primary hover:bg-surface-container-high border border-outline-variant/20'
              }`}
            >
              {filter === 'todos' && 'Todos os Shows'}
              {filter === 'aether' && 'Aether'}
              {filter === 'festival' && 'Festivais'}
              {filter === 'obsidian' && 'Obsidian Project'}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
            search
          </span>
          <input
            type="text"
            placeholder="Pesquisar show, artista ou local..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-lg text-sm text-primary placeholder-on-surface-variant focus:outline-none focus:border-primary-container/60 transition-all font-inter"
          />
        </div>
      </section>

      {/* Showcase Concert Grid */}
      <section className="w-full">
        <h2 className="font-montserrat font-bold text-2xl mb-6 text-left border-l-4 border-primary-container pl-3">
          Shows Disponíveis
        </h2>

        {filteredShows.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredShows.map((show) => (
              <article
                key={show.id}
                className="glass-card overflow-hidden hover:scale-[1.02] hover:border-primary-container/20 transition-all duration-300 flex flex-col group"
              >
                {/* Card Image Cover */}
                <div className="relative h-48 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent z-10"></div>
                  <img
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    alt={show.title}
                    src={show.image}
                  />
                  {/* Floating chip state */}
                  <span className="absolute top-4 left-4 z-20 bg-surface/80 backdrop-blur-md text-[10px] font-bold tracking-widest text-secondary border border-secondary/20 rounded px-2.5 py-1 uppercase font-montserrat">
                    {show.capacityStatus}
                  </span>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="material-symbols-outlined text-secondary text-sm">
                        calendar_today
                      </span>
                      <span className="text-xs text-on-surface-variant font-semibold font-montserrat">
                        {show.date}
                      </span>
                    </div>

                    <h3 className="font-montserrat text-lg font-bold text-primary group-hover:text-primary-container transition-colors leading-tight">
                      {show.title}
                    </h3>
                    <p className="text-secondary text-xs uppercase tracking-wider font-bold font-montserrat">
                      {show.artist}
                    </p>

                    <div className="flex items-start space-x-1.5 pt-1">
                      <span className="material-symbols-outlined text-on-surface-variant text-sm mt-0.5">
                        location_on
                      </span>
                      <span className="text-xs text-on-surface-variant font-inter">
                        {show.location}
                      </span>
                    </div>
                  </div>

                  {/* Card bottom layout and price button */}
                  <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-widest block font-inter">
                        INGRESSO
                      </span>
                      <span className="text-primary font-montserrat font-bold text-sm">
                        {show.price}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => joinQueue(show.id)}
                      className="rose-gold-button px-5 py-2 text-xs tracking-wider uppercase flex items-center gap-1"
                    >
                      Comprar
                      <span className="material-symbols-outlined text-xs">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center text-on-surface-variant font-inter">
            <span className="material-symbols-outlined text-4xl mb-3 block text-on-surface-variant/50">
              sentiment_dissatisfied
            </span>
            Nenhum show encontrado para os termos pesquisados.
          </div>
        )}
      </section>
    </div>
  );
};

export default ShowCatalog;
