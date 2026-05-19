'use client';

import React, { useState } from 'react';
import SlideCard from './SlideCard';

export default function CarouselEditor() {
  // Este estado simula o JSON que a IA vai nos devolver no futuro
  const [slides, setSlides] = useState([
    { 
      id: 1, 
      title: '5 Erros Comuns no Treino', 
      content: 'Descubra o que está travando seus resultados na academia e como consertar hoje.', 
      imagePlaceholder: 'Pessoa frustrada no treino' 
    },
    { 
      id: 2, 
      title: 'Erro 1: Carga Excessiva', 
      content: 'Priorizar o peso em vez da execução destrói suas articulações a longo prazo.', 
      imagePlaceholder: 'Pessoa pegando peso com a postura incorreta' 
    },
    { 
      id: 3, 
      title: 'O Foco Correto', 
      content: 'Concentre-se na contração muscular. Sinta o músculo trabalhar em cada repetição.', 
      imagePlaceholder: 'Foco no detalhe do músculo contraindo' 
    }
  ]);

  return (
    <div className="p-8 w-full min-h-screen bg-slate-900 font-sans">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-green-400">VORTEX Engine</h1>
          <p className="text-slate-400">Gerador Automático de Carrosséis</p>
        </div>
        <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg shadow-green-500/20">
          ✨ Gerar com IA
        </button>
      </header>

      {/* Container horizontal para os slides (Scroll) */}
      <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory">
        {slides.map((slide) => (
          <div key={slide.id} className="snap-center">
            <SlideCard
              title={slide.title}
              content={slide.content}
              imagePlaceholder={slide.imagePlaceholder}
            />
          </div>
        ))}
      </div>
    </div>
  );
}