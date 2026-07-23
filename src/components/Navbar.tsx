import React from 'react';
import { ShoppingBag, MessageCircle, Sparkles, Heart } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigateSection
}) => {
  return (
    <header className="sticky top-0 z-40 bg-amber-50/95 backdrop-blur-md border-b border-emerald-900/10 transition-all shadow-xs">
      {/* Micro Top Bar */}
      <div className="bg-emerald-900 text-amber-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        <span>Entregas Diárias na Sua Região • Peça pelo WhatsApp até às 17h para Envio Rápido</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse hidden sm:inline" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo & Character Badge */}
        <div 
          onClick={() => onNavigateSection('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-full bg-emerald-800 text-amber-300 border-2 border-emerald-700 flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition-transform overflow-hidden relative">
            <span className="text-2xl">🥒</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl sm:text-2xl text-emerald-950 tracking-tight font-serif">
                {BRAND_INFO.name}
              </span>
              <span className="bg-amber-200 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                Artesanal
              </span>
            </div>
            <p className="text-xs text-emerald-800/80 font-medium hidden xs:block">
              {BRAND_INFO.tagline}
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-emerald-900">
          <button 
            onClick={() => onNavigateSection('pilares')} 
            className="hover:text-emerald-600 transition"
          >
            Diferenciais
          </button>
          <button 
            onClick={() => onNavigateSection('cardapio')} 
            className="hover:text-emerald-600 transition"
          >
            Cardápio
          </button>
          <button 
            onClick={() => onNavigateSection('historia')} 
            className="hover:text-emerald-600 transition"
          >
            Nossa História
          </button>
          <button 
            onClick={() => onNavigateSection('depoimentos')} 
            className="hover:text-emerald-600 transition"
          >
            Depoimentos
          </button>
          <button 
            onClick={() => onNavigateSection('faq')} 
            className="hover:text-emerald-600 transition"
          >
            Dúvidas
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-amber-100 hover:bg-amber-200 text-emerald-900 rounded-xl transition border border-amber-300 flex items-center gap-2 font-bold text-sm"
            aria-label="Ver carrinho"
          >
            <ShoppingBag className="w-5 h-5 text-emerald-800" />
            <span className="hidden sm:inline">Pedido</span>
            {cartCount > 0 && (
              <span className="bg-emerald-700 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Primary Direct WhatsApp CTA */}
          <a
            href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent('Olá Dona Abobrinha! Gostaria de ver o cardápio e fazer um pedido de lanches saudáveis!')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all transform active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-current text-emerald-200" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
