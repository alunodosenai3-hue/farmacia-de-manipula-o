import React from "react";
import { FileText, Monitor, Shield, Award, Fingerprint, Activity } from "lucide-react";
import { BENEFITS_DATA } from "../data";

// Helper map to matching Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileCheck: FileText,
  MonitorX: Monitor,
  ShieldAlert: Shield,
  Award: Award,
  Fingerprint: Fingerprint,
  Activity: Activity
};

export default function Benefits() {
  return (
    <section id="rigor" className="relative py-20 md:py-32 bg-[#06040d] border-t border-white/5">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/15">
            CONTRÔLE DE QUALIDADE EXTREMO
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Rigor Farmacêutico e Pureza Laboratorial
          </h2>
          <div className="w-16 h-1 rounded-full bg-emerald-400 mt-1" />
          <p className="text-gray-300 font-sans text-base sm:text-lg text-center mt-2 leading-relaxed">
            Todas as formulações seguem os rigorosos padrões de controle de qualidade nacionais e internacionais.
          </p>
        </div>

        {/* 3x2 Bento-inspired Grid of Glassmorphism Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 hover:cursor-default">
          {BENEFITS_DATA.map((benefit, index) => {
            const IconComponent = iconMap[benefit.iconName] || Award;
            // Highlight the first 3 (which are the specific user requested ones) with subtle glow
            const isHighlighted = index < 3;

            return (
              <div
                key={benefit.id}
                className={`card-glow glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-start gap-5 relative overflow-hidden transition-all duration-300 ${
                  isHighlighted ? "border-emerald-500/20 bg-[#0c0a14]" : "border-white/5 bg-[#06040d]/60"
                }`}
              >
                {/* Soft backdrop glow helper for highlighted ones */}
                {isHighlighted && (
                  <div className="absolute -top-12 -left-12 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
                )}

                {/* Spherical Gradient Wrapper for High-Res Icon */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-emerald-500 rounded-2xl blur-lg opacity-40 animate-pulse" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-400 text-[#06040d] flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <IconComponent className="w-7 h-7 stroke-[2.25]" />
                  </div>
                </div>

                {/* Text Block */}
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-white text-lg md:text-xl flex items-center gap-2">
                    {benefit.title}
                    {isHighlighted && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </h3>
                  <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Interactive corner graphic line */}
                <div className="absolute bottom-0 right-0 w-8 h-8 opacity-10 pointer-events-none">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="100" y1="0" x2="0" y2="100" stroke="#10b981" strokeWidth="4" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Badges Row with Logos */}
        <div className="mt-16 md:mt-24 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center opacity-70">
          <div className="text-center font-mono text-xs text-gray-400">
            <span className="block font-bold text-lg text-white font-display mb-1">ANVISA RDC 67</span>
            CERTIFICAÇÃO MÁXIMA
          </div>
          <div className="text-center font-mono text-xs text-gray-400">
            <span className="block font-bold text-lg text-white font-display mb-1">ISO 9001:2015</span>
            SISTEMA DE QUALIDADE
          </div>
          <div className="text-center font-mono text-xs text-gray-400">
            <span className="block font-bold text-lg text-white font-display mb-1">CONFERIDO LAB</span>
            AUDITORIA TRIMESTRAL
          </div>
          <div className="text-center font-mono text-xs text-gray-400">
            <span className="block font-bold text-lg text-white font-display mb-1">100% LAUDADO</span>
            ATIVOS EXCLUSIVOS
          </div>
        </div>
      </div>
    </section>
  );
}
