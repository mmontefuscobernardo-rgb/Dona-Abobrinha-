import React from 'react';
import { Heart, Sparkles, UtensilsCrossed } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

export const StorySection: React.FC = () => {
  return (
    <section id="historia" className="py-16 sm:py-20 bg-amber-100/50 relative overflow-hidden border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Craft Polaroid Aesthetic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm w-full bg-stone-50 p-4 pb-8 rounded-2xl shadow-xl border border-stone-200 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              {/* Pin / Tape graphic */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-200/90 text-amber-900 text-[10px] font-black px-4 py-1 rounded-sm shadow-xs uppercase tracking-widest border border-amber-300">
                Receitas Testadas com Amor
              </div>

              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
                alt="Testando receitas na cozinha Dona Abobrinha"
                className="w-full h-72 object-cover rounded-xl border border-stone-200 mb-4"
              />

              <div className="text-center space-y-1">
                <span className="font-serif font-black text-emerald-950 text-xl block">
                  "Minha amiga deu a ideia!"
                </span>
                <p className="text-xs text-stone-600 font-medium italic">
                  Tudo começou com um teste despretensioso na cozinha de casa...
                </p>
              </div>

              {/* Character Mascot Badge */}
              <div className="absolute -bottom-5 -right-5 bg-emerald-800 text-amber-300 w-16 h-16 rounded-full border-4 border-white shadow-lg flex items-center justify-center font-bold text-2xl">
                🥒
              </div>
            </div>
          </div>

          {/* Right Column: Copywriting Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="bg-amber-300 text-emerald-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
                Nossa Origem
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-emerald-950 font-serif tracking-tight leading-tight">
                Como surgiu a Dona Abobrinha?
              </h2>
            </div>

            <p className="text-stone-700 text-base leading-relaxed">
              Tudo começou de uma forma totalmente inesperada. Preocupada em ter lanches realmente saudáveis e saborosos para o dia a dia, comecei a testar receitas na minha cozinha.
            </p>

            <p className="text-stone-700 text-base leading-relaxed">
              Uma grande amiga provou, se apaixonou e disparou a frase que mudou tudo: <strong className="text-emerald-950 bg-amber-200/60 px-1 rounded">"Você PRECISA vender isso, todo mundo precisa dessa facilidade!"</strong>.
            </p>

            {/* Story Bullet list */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 bg-white/80 p-3.5 rounded-2xl border border-amber-200">
                <div className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950 text-sm">Cozinha 100% Segura</h4>
                  <p className="text-xs text-stone-600">
                    Eliminamos qualquer traço de glúten para que todos possam comer sem preocupação com estufamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/80 p-3.5 rounded-2xl border border-amber-200">
                <div className="p-1.5 bg-amber-100 text-amber-900 rounded-lg shrink-0 mt-0.5">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950 text-sm">Doçura Natural das Frutas e Mel</h4>
                  <p className="text-xs text-stone-600">
                    Testamos combinações até atingir o ponto perfeito usando tâmaras, bananas maduras e mel de florada pura.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-amber-100 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md transition"
              >
                <UtensilsCrossed className="w-4 h-4 text-amber-300" />
                <span>Provar Nossas Delícias Agoras</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
