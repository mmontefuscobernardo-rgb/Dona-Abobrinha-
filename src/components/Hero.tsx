import React from 'react';
import { MessageCircle, ShieldCheck, Star, HeartHandshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá Dona Abobrinha! Vi a oferta no site e quero garantir lanches saudáveis, sem glúten e sem conservantes para minha semana!'
  )}`;

  return (
    <section id="hero" className="relative bg-gradient-to-b from-amber-50 via-emerald-50/40 to-amber-50/80 pt-8 pb-16 lg:py-20 overflow-hidden border-b border-emerald-900/10">
      {/* Decorative organic background shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Conversion Copy & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Micro Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-100/90 border border-emerald-300 text-emerald-950 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
              <span>Cozinha 100% Livre de Glúten • Prático & Funcional</span>
            </div>

            {/* Headline with Clear Promise */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-950 tracking-tight leading-[1.15] font-serif">
              Coma Lanches Deliciosos Todos os Dias <span className="text-emerald-700 underline decoration-amber-400 decoration-wavy decoration-2">Sem Estufamento</span>, Sem Glúten e Zero Açúcar Refinado.
            </h1>

            {/* Objective Service Description */}
            <p className="text-base sm:text-lg text-emerald-900/90 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Receba em casa muffins salgados e doces funcionais preparados artesanalmente com ingredientes 100% naturais, <strong className="text-emerald-950 font-bold">sem conservantes</strong> e adoçados unicamente com <strong className="text-emerald-950 font-bold">frutas frescas ou mel puro</strong>.
            </p>

            {/* Core Pillars Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 pb-2">
              <div className="flex items-center gap-2 bg-white/80 p-2.5 rounded-xl border border-emerald-100 shadow-2xs text-left">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-emerald-950">100% Sem Glúten</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 p-2.5 rounded-xl border border-emerald-100 shadow-2xs text-left">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-emerald-950">Sem Conservantes</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 p-2.5 rounded-xl border border-emerald-100 shadow-2xs text-left">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-emerald-950">Com Frutas ou Mel</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all transform active:scale-98 group border-b-4 border-emerald-900"
              >
                <MessageCircle className="w-6 h-6 fill-current text-emerald-200 group-hover:rotate-12 transition-transform" />
                <span>MONTE SEU PEDIDO NO WHATSAPP</span>
              </a>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-amber-100 text-emerald-950 font-bold text-base px-6 py-4 rounded-2xl border-2 border-emerald-800/30 transition shadow-xs"
              >
                <span>Ver Cardápio</span>
                <ArrowRight className="w-4 h-4 text-emerald-700" />
              </button>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 border-t border-emerald-900/10">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-500" />
                  ))}
                </div>
                <span className="text-xs font-bold text-emerald-950">
                  4.9/5 (1.200+ clientes satisfeitos)
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Recomendado por Nutricionistas</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Product Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Product Card Visual */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-amber-100/60 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1587536849024-da88f7229f38?auto=format&fit=crop&q=80&w=800"
                  alt="Muffins saudáveis e fresquinhos Dona Abobrinha"
                  className="w-full h-[380px] sm:h-[420px] object-cover"
                />

                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/20 to-transparent" />

                {/* Floating Badge 1: Top Left */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg border border-amber-200 flex items-center gap-2">
                  <span className="text-lg">🥒</span>
                  <span className="text-xs font-extrabold text-emerald-950 uppercase tracking-wide">
                    Dona Abobrinha
                  </span>
                </div>

                {/* Floating Badge 2: Top Right */}
                <div className="absolute top-4 right-4 bg-emerald-700 text-amber-200 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-emerald-600">
                  Saudáveis & Cheios de Sabor!
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-emerald-950/80 backdrop-blur-md rounded-2xl border border-emerald-800/50">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-amber-200 text-base">
                      Muffins & Cookies Funcionais
                    </h3>
                    <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2 py-0.5 rounded-md">
                      Fresquinho
                    </span>
                  </div>
                  <p className="text-xs text-stone-200">
                    Massa levinha com legumes frescos, proteína e dulçor natural de fruta e mel.
                  </p>
                </div>
              </div>

              {/* Decorative Secondary Sticker */}
              <div className="absolute -bottom-6 -left-6 bg-amber-400 text-emerald-950 p-4 rounded-2xl shadow-xl border-2 border-white transform -rotate-3 hidden sm:block max-w-[200px]">
                <div className="flex items-center gap-2 mb-1">
                  <HeartHandshake className="w-5 h-5 text-emerald-900" />
                  <span className="font-black text-xs uppercase tracking-wider">Feito com Amor</span>
                </div>
                <p className="text-[11px] font-medium leading-snug">
                  "Testado e aprovado para matar a fome da tarde com saúde!"
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
