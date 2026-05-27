import React from "react";
import { ArrowRight, Sparkles, Shield, Award, Users } from "lucide-react";

export default function Hero() {
  const handleCTA = () => {
    window.open("https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita", "_blank");
  };

  return (
    <section id="hero-section" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#06040d]">
      {/* Background Neon Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 translateY-1/3 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Texts */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          {/* Scientific Mini Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-light text-emerald-400 text-xs font-mono tracking-wider font-semibold animate-bounce shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BIOFÓRMULA – EXCELÊNCIA MOLECULAR</span>
          </div>

          {/* Heading with Elegant Gradient to White */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
            Medicamentos manipulados com{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-white bg-clip-text text-transparent">
              precisão molecular
            </span>{" "}
            e ativos certificados
          </h1>

          {/* High-contrast and persuasive subheadline */}
          <p className="text-gray-300 font-sans text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
            Fórmulas personalizadas de alta eficácia sob rígido controle de qualidade para a sua saúde e longevidade.
          </p>

          {/* Bullets & Mini indicators inside hero */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-lg mt-2">
            <div className="flex items-center gap-2.5 text-gray-300 font-sans text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Matérias-Primas LAUDADAS</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300 font-sans text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Auditoria de Lote ANVISA</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300 font-sans text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Dermatologicamente Limpos</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300 font-sans text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Veterinário & Pediátrico</span>
            </div>
          </div>

          {/* High glow pulsating CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-4">
            <button
              id="hero-primary-cta"
              onClick={handleCTA}
              className="glow-btn animate-pulse-glow bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-extrabold text-base px-8 py-4.5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
            >
              Fazer Orçamento pelo WhatsApp
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#rigor"
              className="px-6 py-4 rounded-2xl border border-white/10 hover:border-emerald-500/40 hover:bg-white/5 text-gray-300 hover:text-white transition-all text-center font-sans font-semibold text-sm flex items-center justify-center gap-2"
            >
              Conhecer Laboratório
            </a>
          </div>
        </div>

        {/* Hero Interactive Laboratory Card Widget */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          <div className="relative z-10 glass-panel rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl hover:border-emerald-500/20 transition-all duration-300">
            {/* Visual Glass Header with Medical Lab Wave */}
            <div className="flex items-center justify-between pb-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-gray-400 font-mono text-xs tracking-wider uppercase">
                  MONITOR DE QUALIDADE ATIVO
                </span>
              </div>
              <span className="text-emerald-400 font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-400/10">
                100% SEGURO
              </span>
            </div>

            {/* Quick value proposition panel */}
            <div className="space-y-6 pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base">
                    Farmacêuticos de Plantão
                  </h3>
                  <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">
                    Sua receita passa por dupla verificação antes de entrar em linha de produção.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base">
                    Ativos Certificados (LGC/ISO)
                  </h3>
                  <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">
                    Matérias-primas puras homologadas com grau farmacêutico máximo.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base">
                    Bem-Estar Familiar
                  </h3>
                  <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">
                    Dosagens sob medida para recém-nascidos, adultos dermo-sensíveis, idosos e pets.
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated Live User Count to elicit trust */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                28 orçamentos em andamento
              </span>
              <span>São Paulo & Grande SP</span>
            </div>
          </div>

          {/* Underlay Glass glow decoration */}
          <div className="absolute -bottom-6 -right-6 w-full h-full border border-emerald-500/10 rounded-3xl -z-10 bg-emerald-500/2" />
        </div>
      </div>
    </section>
  );
}
