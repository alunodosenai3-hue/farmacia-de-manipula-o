import React from "react";
import { Star, CheckCircle, ShieldCheck, ThumbsUp } from "lucide-react";
import { TESTIMONIALS_DATA } from "../data";

export default function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-20 md:py-32 bg-[#06040d] border-t border-white/5">
      {/* Visual neon back lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Google Reviews Style Trust Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16 md:mb-24 pb-12 border-b border-white/5">
          <div className="text-left max-w-xl">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/15 block mb-3 w-fit">
              DEPOIMENTOS DE PACIENTES E MÉDICOS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              A farmácia de manipulação de maior credibilidade
            </h2>
            <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed mt-2">
              Pacientes reais avaliam o rigor lab, a assertividade molecular e a entrega dedicada da BioFórmula no dia a dia.
            </p>
          </div>

          {/* Rating Summary Box (Certified Google Reviews Style) */}
          <div className="bg-[#0c0a14] border border-white/10 rounded-3xl p-6 md:p-8 flex items-center gap-6 shadow-2xl relative overflow-hidden shrink-0 w-full sm:w-auto">
            {/* Ambient background accent */}
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />

            <div className="text-center">
              <span className="block font-display font-black text-5xl md:text-6xl text-white leading-none">
                4.9
              </span>
              <span className="text-gray-500 font-mono text-[10px] tracking-wider block mt-1">FORA DE 5.0</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {/* Stars */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-emerald-400 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 font-sans text-sm font-bold">
                <CheckCircle className="w-4 h-4 fill-current text-emerald-400" />
                <span>Opiniões Coletadas no Google</span>
              </div>
              <p className="text-gray-400 text-xs font-sans">
                Mais de 2.450 fórmulas entregues e validadas.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Real-world Testimonials Block (Grid 3 Columns on desktop, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5 hover:border-emerald-500/25 transition-all duration-300 flex flex-col justify-between gap-6 card-glow relative"
            >
              {/* Five mini rating stars */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    ))}
                  </div>

                  {/* Certified Green Badge */}
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-400 text-[10px] uppercase font-mono tracking-wider font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Cliente Verificado
                  </span>
                </div>

                {/* Testimonial specific text */}
                <p className="text-gray-300 font-sans text-sm md:text-base leading-relaxed text-left italic">
                  "{t.text}"
                </p>
              </div>

              {/* Author Persona block */}
              <div className="flex items-center gap-4 pt-5 border-t border-white/5 text-left">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/20 shadow-md shadow-black/30 shrink-0"
                />
                <div>
                  <h4 className="text-white font-display font-bold text-sm md:text-base">
                    {t.name}
                  </h4>
                  <p className="text-emerald-400 font-sans text-xs font-semibold mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>

              {/* Helpfulness counter (very natural layout feature to prompt truthfulness) */}
              <div className="absolute bottom-6 right-6 opacity-30 flex items-center gap-1 text-xs text-gray-400">
                <ThumbsUp className="w-3 h-3" />
                <span>Útil</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
