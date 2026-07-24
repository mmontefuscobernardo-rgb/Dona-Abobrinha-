import React, { useState } from 'react';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

interface FloatingWhatsappProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const FloatingWhatsapp: React.FC<FloatingWhatsappProps> = ({ cartCount, onOpenCart }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá Dona Abobrinha! Vi o site e gostaria de tirar dúvidas e fazer meu pedido de lanches saudáveis!'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pointer-events-auto transition-all duration-300">
      
      {/* 1. Floating Cart Drawer Trigger (if items present) */}
      {cartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-2xl border-2 border-amber-200 animate-bounce transition-transform active:scale-95"
          aria-label="Ver sacola de pedidos"
        >
          <ShoppingBag className="w-4 h-4 text-emerald-900" />
          <span>Ver Pedido ({cartCount})</span>
        </button>
      )}

      {/* 2. Helpful Tooltip / Greeting Bubble (desktop & mobile) */}
      {showTooltip && (
        <div className="bg-white/95 backdrop-blur-md text-emerald-950 p-3 rounded-2xl shadow-xl border border-emerald-800/20 max-w-[240px] text-xs relative animate-fadeIn">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-stone-400 hover:text-stone-700 p-0.5"
            aria-label="Fechar mensagem"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-emerald-800 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Atendimento Online</span>
          </div>
          <p className="text-[11px] text-stone-600 leading-snug">
            Dúvidas sobre o cardápio? Clique para falar direto conosco no WhatsApp! 🥒
          </p>
        </div>
      )}

      {/* 3. Sticky Floating WhatsApp Button - Follows scrolling on ALL screens */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm py-3.5 px-4 sm:px-5 rounded-full shadow-2xl border-2 border-emerald-500 transition-all duration-300 transform hover:scale-105 active:scale-95"
        aria-label="Pedir no WhatsApp da Dona Abobrinha"
      >
        {/* Pulse Effect Ping ring */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
        </span>

        <MessageCircle className="w-6 h-6 fill-current text-emerald-200 group-hover:rotate-12 transition-transform shrink-0" />
        
        <div className="flex flex-col text-left">
          <span className="leading-none text-[10px] text-emerald-200 font-bold uppercase tracking-wider hidden sm:block">
            Online Agora
          </span>
          <span className="leading-tight font-black">
            Pedir no WhatsApp
          </span>
        </div>
      </a>

    </div>
  );
};
