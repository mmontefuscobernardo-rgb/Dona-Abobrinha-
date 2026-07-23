import React from 'react';
import { Star, Quote, Heart, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/landingData';

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-16 sm:py-20 bg-amber-50/50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="bg-emerald-100 text-emerald-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
            Prova Social & Aprovado por Nutris
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-emerald-950 font-serif tracking-tight">
            Quem prova, se apaixona e indica de olhos fechados.
          </h2>
          <p className="text-stone-600 text-base">
            Veja o que clientes, influenciadoras e profissionais da saúde estão falando sobre a Dona Abobrinha:
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`bg-white p-7 rounded-3xl border shadow-sm flex flex-col justify-between relative transition hover:shadow-md ${
                testimonial.featured
                  ? 'border-2 border-emerald-600'
                  : 'border-stone-200'
              }`}
            >
              <div className="space-y-4">
                {/* Header Stars + Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {testimonial.handle && (
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      {testimonial.handle}
                    </span>
                  )}
                </div>

                {/* Content */}
                <p className="text-sm text-stone-700 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-600"
                />
                <div>
                  <h4 className="font-extrabold text-emerald-950 text-sm flex items-center gap-1">
                    {testimonial.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-xs text-stone-500 font-medium">
                    {testimonial.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Social Proof Highlight Banner */}
        <div className="mt-10 bg-white p-6 rounded-2xl border border-stone-200 text-center flex flex-wrap items-center justify-center gap-8 shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-emerald-950 font-serif">1.200+</span>
            <span className="text-xs text-stone-600 font-medium text-left leading-tight">
              Lanches Entregues<br />com Sucesso
            </span>
          </div>

          <div className="h-8 w-px bg-stone-200 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-emerald-950 font-serif">100%</span>
            <span className="text-xs text-stone-600 font-medium text-left leading-tight">
              Livre de Glúten<br />& Conservantes
            </span>
          </div>

          <div className="h-8 w-px bg-stone-200 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-emerald-950 font-serif">4.9/5 ★</span>
            <span className="text-xs text-stone-600 font-medium text-left leading-tight">
              Avaliação Média<br />dos Clientes
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
