import React from "react";
import { Phone, Instagram, Facebook, Mail, MapPin, Clock, Shield } from "lucide-react";
import { BRAND_NAME } from "../data";

export default function Footer() {
  const handleAction = () => {
    window.open("https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita", "_blank");
  };

  return (
    <footer id="operational-footer" className="bg-[#050309] text-gray-400 font-sans border-t border-white/5 relative overflow-hidden">
      
      {/* Decorative underlay light */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Contacts Grid section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Logo Brand Descriptor Column */}
          <div className="flex flex-col items-start gap-4 text-left">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#050309] rounded-[7px] flex items-center justify-center">
                  <span className="text-emerald-400 font-extrabold text-sm font-display">BF</span>
                </div>
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">
                BioFórmula
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed mt-2">
              Medicamentos manipulados de precisão molecular, desenvolvidos para otimizar o bem-estar familiar, imunidade e longevidade saudável.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://facebook.com/bioformulafarma"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-[#06040d] transition-all flex items-center justify-center text-gray-400 shadow-md focus:outline-none"
                aria-label="Acessar nossa página no Facebook"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://instagram.com/bioformula.oficial"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-[#06040d] transition-all flex items-center justify-center text-gray-400 shadow-md focus:outline-none"
                aria-label="Acessar nosso perfil no Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Business Hours & Localization Column */}
          <div className="flex flex-col items-start gap-4 text-left">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase">
              Contato & Localização
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Cadastrado no Google Meu Negócio:</strong>
                  <br />
                  BioFórmula Farmácia de Manipulação
                  <br />
                  Av. Paulista, 1000 - Jardins, São Paulo/SP
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Segunda a Sexta: 08h às 20h<br />Sábados: 08h às 14h</span>
              </div>
            </div>
          </div>

          {/* Direct channels Support Column */}
          <div className="flex flex-col items-start gap-4 text-left">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase">
              Vendas & Orçamentos
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>(11) 99999-0001</span>
              </a>
              <a
                href="mailto:orcamento@bioformula.com.br"
                className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                aria-label="Enviar email para orçamento@bioformula.com.br"
              >
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="break-all">orcamento@bioformula.com.br</span>
              </a>
            </div>
          </div>

          {/* Quick links & regulatory backup Column */}
          <div className="flex flex-col items-start gap-4 text-left">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase">
              Garantia Biosegura
            </h4>
            <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 flex items-start gap-2.5">
              <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Suas fórmulas são preparadas sob capela de filtragem HEPA, o maior padrão técnico hospitalar disponível no mundo.
              </p>
            </div>
          </div>

        </div>

        {/* Regulatory, CRF, CNPJ details block (Essential and mandatory for Master Pharmacies in Brazil) */}
        <div className="mt-8 pt-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 text-xs text-gray-500 text-left leading-relaxed font-mono uppercase">
          <div className="space-y-1">
            <p className="text-gray-400 font-semibold font-sans">
              BioFórmula Farmácia de Manipulação Ltda. — CNPJ: 12.345.678/0001-90
            </p>
            <p>
              Inscrição Estadual: 149.284.195.111 · Alvará Sanitário Nº: 355030801-477-000021-1-2
            </p>
            <p>
              Farmacêutica Responsável Técnica: Dra. Heloísa Ramos de Azevedo — CRF/SP: 49.382
            </p>
          </div>
          
          <div className="space-y-1 border-t lg:border-t-0 pt-4 lg:pt-0 lg:text-right">
            <p>Portaria SVS/MS nº 344/98 · RDC nº 67/2007 ANVISA</p>
            <p>© {new Date().getFullYear()} BioFórmula. Todos os direitos reservados.</p>
            <p className="text-[10px] text-emerald-500/50 font-bold">Desenvolvido com Rigor Molecular</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
