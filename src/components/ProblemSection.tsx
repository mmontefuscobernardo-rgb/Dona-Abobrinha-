import React from 'react';
import { AlertCircle, Frown, Sparkles, CheckCircle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-16 bg-stone-100/80 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="bg-amber-200 text-amber-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            Sua rotina merece mais saúde
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-emerald-950 font-serif tracking-tight leading-tight">
            Chega de escolher entre passar fome na correria ou comer lanches que pesam no estômago.
          </h2>
          <p className="text-base text-stone-700 leading-relaxed">
            Você tenta manter o foco na alimentação saudável, mas quando bate a fome no meio da tarde ou antes do treino, a realidade é frustrante:
          </p>
        </div>

        {/* 3 Pain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs relative overflow-hidden group hover:border-amber-400 transition">
            <div className="w-12 h-12 bg-red-100 text-red-700 rounded-xl flex items-center justify-center font-bold mb-4">
              <Frown className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-emerald-950 text-lg mb-2">
              Estufamento e Desconforto
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              O glúten e o trigo refinado deixam seu abdômen estufado, tiram sua energia e atrapalham seu bem-estar durante o resto do dia.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs relative overflow-hidden group hover:border-amber-400 transition">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center font-bold mb-4">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-emerald-950 text-lg mb-2">
              Enganações "Fit" de Prateleira
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Produtos ditos "saudáveis" de supermercado entupidos de açúcar maquiado, adoçantes sintéticos e conservantes químicos que inflamam o corpo.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs relative overflow-hidden group hover:border-amber-400 transition">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-bold mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-emerald-950 text-lg mb-2">
              Falta de Tempo para Cozinhar
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Você não tem horas livres no fim de semana para preparar lanches do zero para a semana toda, acabando refém do delivery tradicional.
            </p>
          </div>
        </div>

        {/* Transition callout */}
        <div className="mt-12 bg-emerald-900 text-amber-100 p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-emerald-800">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-bold text-lg sm:text-xl text-amber-300 font-serif">
              A boa notícia? A Dona Abobrinha resolve tudo isso para você.
            </h4>
            <p className="text-sm text-emerald-100">
              Lanches caseiros congelados ou fofinhos prontos para esquentar em 3 minutos.
            </p>
          </div>
          <a
            href="#cardapio"
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-sm px-6 py-3.5 rounded-xl transition shadow-md"
          >
            Quero Escolher Meus Lanches
          </a>
        </div>

      </div>
    </section>
  );
};
