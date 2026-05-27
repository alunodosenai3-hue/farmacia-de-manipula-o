import React from "react";
import { ArrowUpRight, FlaskConical, Target } from "lucide-react";
import { SUCCESS_CASES_DATA } from "../data";

export default function Portfolio() {
  const handleAction = () => {
    window.open("https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita", "_blank");
  };

  return (
    <section id="portfolio" className="relative py-20 md:py-32 bg-[#06040d] border-t border-white/5">
      {/* Absolute backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/15">
            CONHEÇA NOSSAS ESTRUTURAS CIENTÍFICAS
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Nossos Diferenciais de Alta Tecnologia
          </h2>
          <div className="w-16 h-1 rounded-full bg-emerald-400 mt-1" />
          <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed mt-2 text-center">
            Instalações certificadas e bioseguras projetadas exclusivamente para o bem-estar e longevidade de sua família.
          </p>
        </div>

        {/* 3x2 Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 hover:cursor-default">
          {SUCCESS_CASES_DATA.map((item) => (
            <div
              key={item.id}
              onClick={handleAction}
              className="group relative h-[380px] md:h-[420px] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl cursor-pointer"
            >
              {/* Image with beautiful scale transition */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Natural elegant bottom gradient (scenic overlay to ensure constant text readability) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06040d] via-[#06040d]/40 to-transparent transition-opacity duration-300 z-10" />

              {/* Persuasive hovering overlay - reveal mask */}
              <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-8 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-out z-20">
                <div className="w-12 h-12 rounded-full bg-emerald-400 text-[#06040d] flex items-center justify-center shadow-lg shadow-emerald-400/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  <ArrowUpRight className="w-6 h-6 stroke-[2.5]" />
                </div>
                <p className="text-emerald-400 font-mono text-xs tracking-widest font-bold uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {item.category}
                </p>
                <h4 className="text-white font-display font-extrabold text-xl text-center max-w-xs transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                  {item.title}
                </h4>
                <div className="mt-2 text-[#06040d] bg-white font-sans text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md shadow-black/20 hover:bg-emerald-400 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                  <span>{item.callToAction}</span>
                </div>
              </div>

              {/* Static visual content at the bottom before hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-15 flex flex-col gap-2 text-left group-hover:opacity-0 transition-all duration-300">
                <span className="text-emerald-400 font-mono text-xs font-bold tracking-widest uppercase">
                  {item.category}
                </span>
                <h3 className="text-white font-display font-bold text-lg md:text-xl leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic callout banner */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500/10 to-teal-500/5 border border-emerald-500/15 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="max-w-xl">
            <span className="text-emerald-400 font-mono text-xs font-bold tracking-wider uppercase block mb-1">
              PRODUÇÃO SOB RIGOROSA AUDITORIA
            </span>
            <h3 className="text-white font-display font-extrabold text-xl md:text-2xl">
              Deseja conhecer nossos protocolos ou solicitar uma fórmula sob demanda específica?
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Consulte diretamente nosso farmacêutico residente pelo WhatsApp. Oferecemos ajuste de equivalência salina e verificação ativa sem compromisso.
            </p>
          </div>
          <button
            onClick={handleAction}
            className="glow-btn bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-bold py-4 px-8 rounded-2xl flex items-center gap-2 whitespace-nowrap shadow-lg shadow-emerald-500/15"
          >
            Falar com Farmacêutico
          </button>
        </div>

      </div>
    </section>
  );
}
