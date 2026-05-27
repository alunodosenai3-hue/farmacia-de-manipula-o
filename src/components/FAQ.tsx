import React, { useState } from "react";
import { ChevronDown, HelpCircle, Phone, ArrowRight } from "lucide-react";
import { FAQ_DATA } from "../data";

export default function FAQ() {
  // Use state to track which index is currently open (supports toggle logic)
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleCTA = () => {
    window.open("https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita", "_blank");
  };

  return (
    <section id="faq" className="relative py-20 md:py-32 bg-[#06040d] border-t border-white/5">
      {/* Abstract light decor */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/15">
            SUPORTE E PERGUNTAS FREQUENTES
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Dúvidas Frequentes da Sua Manipulação
          </h2>
          <div className="w-16 h-1 rounded-full bg-emerald-400 mt-1" />
          <p className="text-gray-400 font-sans text-base sm:text-lg leading-relaxed mt-2">
            Respondemos de forma honesta às objeções mais comuns sobre ativos, prazos, preços e segurança.
          </p>
        </div>

        {/* Interactive Accordion List */}
        <div className="flex flex-col gap-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "bg-[#0c0a14] border border-emerald-500/20 shadow-xl"
                    : "bg-[#06040d] border border-white/5 hover:border-white/10"
                }`}
              >
                {/* Button Header Click Trigger */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full px-6 py-5 md:py-6 flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-2xl"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3.5">
                    <HelpCircle className={`w-5 h-5 shrink-0 mt-0.5 transition-colors duration-300 ${
                      isOpen ? "text-emerald-400" : "text-gray-500"
                    }`} />
                    <span className="text-white font-sans font-bold text-base md:text-lg leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Chevron rotating indicator */}
                  <div className={`p-1.5 rounded-lg bg-white/5 text-gray-400 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-emerald-400 bg-emerald-400/10" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4 text-inherit" />
                  </div>
                </button>

                {/* Answer section with smooth expansion rendering */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-white/5" : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 md:px-[60px] md:py-6 text-gray-300 font-sans text-sm md:text-base leading-relaxed text-left">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support helper box at the bottom */}
        <div className="mt-16 bg-[#0c0a14] border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="font-display font-bold text-white text-lg">
              Ainda tem alguma dúvida específica sobre a sua dosagem?
            </h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">
              Fale agora com a nossa equipe de farmacêuticos em atendimento de plantão permanente.
            </p>
          </div>
          <button
            onClick={handleCTA}
            className="glow-btn bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-bold py-3.5 px-6 rounded-xl flex items-center gap-1.5 whitespace-nowrap shadow-md shadow-emerald-500/15 text-sm shrink-0"
          >
            Fazer Pergunta
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
