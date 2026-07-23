import React from 'react';
import { MessageCircle, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

export const CtaFinal: React.FC = () => {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá Dona Abobrinha! Quero garantir meus lanches saudáveis e cheios de sabor para esta semana!'
  )}`;

  return (
    <section className="py-20 bg-gradient-to-b from-emerald-900 to-emerald-950 text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-emerald-700/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 bg-amber-400 text-emerald-950 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
          <Sparkles className="w-4 h-4 text-emerald-900" />
          <span>Garanta a Sua Semana Leve & Sem Estufamento</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black font-serif text-amber-100 tracking-tight leading-tight max-w-3xl mx-auto">
          Pronto para transformar seus lanches da tarde com saúde e sabor de verdade?
        </h2>

        <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto font-medium leading-relaxed">
          Peça agora seus muffins, cookies e bolinhos sem glúten e sem conservantes. Atendimento humano e rápido direto pelo WhatsApp!
        </p>

        {/* Benefits Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-amber-200">
          <div className="flex items-center gap-1.5 bg-emerald-800/80 px-3 py-1.5 rounded-xl border border-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>100% Livre de Glúten</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-800/80 px-3 py-1.5 rounded-xl border border-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Sem Açúcar Refinado</span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-800/80 px-3 py-1.5 rounded-xl border border-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Entregas Agendadas na Sua Região</span>
          </div>
        </div>

        {/* Giant WhatsApp CTA */}
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-lg sm:text-xl px-10 py-5 rounded-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 border-b-4 border-amber-600"
          >
            <MessageCircle className="w-7 h-7 fill-current text-emerald-950" />
            <span>FAZER MEU PEDIDO AGORA NO WHATSAPP</span>
          </a>
        </div>

        <p className="text-xs text-emerald-300/80 pt-2 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Atendimento rápido • {BRAND_INFO.whatsappDisplay}</span>
        </p>

      </div>
    </section>
  );
};
