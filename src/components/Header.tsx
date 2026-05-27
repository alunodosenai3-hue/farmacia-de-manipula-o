import React, { useState, useEffect } from "react";
import { Menu, X, Phone, FlaskConical } from "lucide-react";
import { BRAND_NAME } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Início", href: "#" },
    { label: "Rigor Laboratorial", href: "#rigor" },
    { label: "Oferta & Desconto", href: "#oferta" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Avaliações", href: "#depoimentos" },
    { label: "FAQ", href: "#faq" }
  ];

  const handleWhatsAppAction = () => {
    window.open("https://wa.me/5511999990001?text=Quero%20fazer%20um%20orcamento%20de%20receita", "_blank");
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-55 transition-all duration-300 ${
        isScrolled
          ? "bg-[#06040d]/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md shadow-emerald-500/10">
            <div className="w-full h-full bg-[#06040d] rounded-[10px] flex items-center justify-center transition-all duration-300 group-hover:bg-transparent">
              <FlaskConical className="w-5 h-5 text-emerald-400 group-hover:text-[#06040d] transition-all duration-300" />
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-lg md:text-xl text-white tracking-tight block">
              BioFórmula
            </span>
            <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-mono -mt-1 block">
              Manipulação
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-gray-400 hover:text-white font-sans text-sm font-medium transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center">
          <button
            id="header-cta-btn"
            onClick={handleWhatsAppAction}
            className="glow-btn bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Phone className="w-4 h-4 fill-current" />
            Enviar Receita
          </button>
        </div>

        {/* Mobile Hamburguer */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-400 hover:text-white p-2 focus:outline-none"
          aria-label="Abrir menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden absolute top-full left-0 right-0 bg-[#06040d] border-b border-white/10 shadow-2xl px-6 py-8 flex flex-col gap-5 z-50 animate-slide-up"
        >
          {menuItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-emerald-400 font-sans text-base font-semibold py-2 transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-white/5">
            <button
              id="mobile-header-cta"
              onClick={() => {
                handleWhatsAppAction();
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-[#06040d] font-sans font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all text-base animate-pulse-glow"
            >
              <Phone className="w-5 h-5 fill-current" />
              Enviar Receita WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
