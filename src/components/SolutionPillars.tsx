import React from 'react';
import { ShieldCheck, Leaf, Apple, Heart, Check } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

export const SolutionPillars: React.FC = () => {
  return (
    <section id="pilares" className="py-16 sm:py-20 bg-amber-50/60 border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="bg-emerald-800 text-amber-200 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            Nossos Diferenciais
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-emerald-950 font-serif tracking-tight">
            Comida de verdade feita como na sua casa.
          </h2>
          <p className="text-base text-emerald-900/80 font-medium">
            Na Dona Abobrinha, não usamos pozinhos mágicos ou atalhos industriais. Apenas os 3 pilares da verdadeira nutrição leve:
          </p>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-8 border-2 border-emerald-100 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-emerald-600 hover:shadow-md transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-emerald-950 font-serif">
                1. 100% Sem Glúten
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Nossa cozinha é estritamente livre de trigo e traços de glúten. Você saboreia seus muffins e pãezinhos com digestão leve, sem inchaço e com total segurança para celíacos e sensíveis.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-bold text-emerald-800">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Sua digestão agradece desde o 1º dia</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-8 border-2 border-emerald-100 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-emerald-600 hover:shadow-md transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-emerald-950 font-serif">
                2. Sem Conservantes
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Usamos vegetais frescos como abobrinha, espinafre e cenoura, combinados com temperos naturais e proteínas selecionadas. Nada de aditivos sintéticos ou corantes químicos.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-bold text-emerald-800">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Ingredientes frescos e selecionados</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-8 border-2 border-emerald-100 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-emerald-600 hover:shadow-md transition">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <Apple className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-emerald-950 font-serif">
                3. Adoçados com Fruta ou Mel
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Nossos cookies e bolinhos têm aquele doçor reconfortante vindo da banana, das tâmaras orgânicas e do mel puro. Zero açúcar branco refinado e zero adoçantes artificiais amargos.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-bold text-emerald-800">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Doçura natural sem picos de glicemia</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
