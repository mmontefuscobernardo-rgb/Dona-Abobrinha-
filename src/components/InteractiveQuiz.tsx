import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, MessageCircle, RefreshCw } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

export const InteractiveQuiz: React.FC = () => {
  const [step, setStep] = useState(1);
  const [objective, setObjective] = useState('');
  const [sweetOrSavory, setSweetOrSavory] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleReset = () => {
    setStep(1);
    setObjective('');
    setSweetOrSavory('');
    setQuantity('');
  };

  const getRecommendation = () => {
    if (objective === 'lanche-tarde') {
      return {
        title: 'Kit Tarde Leve & Proteica',
        description: 'Muffins de Espinafre e Frango + Cookies de Tâmaras e Cacau. A energia ideal sem pesar!',
        items: ['3x Muffin Espinafre com Queijo', '3x Muffin Frango e Cenoura', '4x Cookies de Aveia e Tâmara'],
        price: 'R$ 119,00'
      };
    } else if (objective === 'familia') {
      return {
        title: 'Combo Lancheira Saudável & Família',
        description: 'Doces saudáveis sem açúcar e muffins nutritivos que as crianças devoram!',
        items: ['4x Muffins Salgados Sortidos', '4x Bolinhos de Banana com Mel', '4x Cookies de Tâmaras'],
        price: 'R$ 139,00'
      };
    } else {
      return {
        title: 'Combo Semana 100% Fit',
        description: 'Variedade completa para ter lanches prontos e congelados de segunda a domingo.',
        items: ['5x Muffins Salgados', '5x Doces Funcionais (Cookies e Bolinhos)'],
        price: 'R$ 129,90'
      };
    }
  };

  const recommendation = getRecommendation();

  const generateQuizWhatsappUrl = () => {
    const text = `Olá Dona Abobrinha! Fiz o teste no site e meu combo ideal recomendado foi: *${recommendation.title}* (${recommendation.price}). Gostaria de agendar a entrega!`;
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="py-16 bg-emerald-950 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center space-y-3 mb-8">
          <span className="bg-amber-400 text-emerald-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
            Diagnóstico Rápido de 30 Segundos
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-amber-100 tracking-tight">
            Não sabe o que escolher? Descubra o Combo Ideal
          </h2>
          <p className="text-emerald-200 text-sm sm:text-base">
            Responda 3 perguntas rápidas para receber a recomendação exata para o seu objetivo.
          </p>
        </div>

        <div className="bg-emerald-900/90 border border-emerald-800 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-md">
          
          {/* Quiz Step 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-amber-200 font-serif">
                1. Qual é o seu principal objetivo com os lanches?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'lanche-tarde', label: 'Lanche da tarde prático no trabalho' },
                  { id: 'familia', label: 'Opções saudáveis para crianças e família' },
                  { id: 'semana-fit', label: 'Praticidade para a semana toda sem glúten' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setObjective(item.id);
                      setStep(2);
                    }}
                    className={`p-4 rounded-2xl border text-left text-sm font-bold transition hover:bg-emerald-800 ${
                      objective === item.id
                        ? 'border-amber-400 bg-emerald-800 text-amber-200'
                        : 'border-emerald-700 bg-emerald-950/60 text-stone-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-amber-200 font-serif">
                2. Qual o seu paladar preferido para o dia a dia?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'salgado', label: 'Prefiro mais Salgados (Muffins & Pães)' },
                  { id: 'doce', label: 'Prefiro mais Doces Fit (Cookies & Bolos)' },
                  { id: 'equilibrado', label: 'Gosto do equilíbrio 50% Salgado e 50% Doce' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSweetOrSavory(item.id);
                      setStep(3);
                    }}
                    className={`p-4 rounded-2xl border text-left text-sm font-bold transition hover:bg-emerald-800 ${
                      sweetOrSavory === item.id
                        ? 'border-amber-400 bg-emerald-800 text-amber-200'
                        : 'border-emerald-700 bg-emerald-950/60 text-stone-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Step 3 Result */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-4">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Combo Recomendado para Você
                </span>
                <button
                  onClick={handleReset}
                  className="text-xs text-stone-300 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refazer
                </button>
              </div>

              <div className="bg-emerald-950 p-6 rounded-2xl border border-amber-400/50 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-2xl font-black text-amber-300 font-serif">
                      {recommendation.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-200 mt-1">
                      {recommendation.description}
                    </p>
                  </div>
                  <span className="text-xl font-black text-amber-400 bg-emerald-900 px-3 py-1 rounded-xl border border-amber-400/30 whitespace-nowrap">
                    {recommendation.price}
                  </span>
                </div>

                <div className="space-y-2 pt-2 border-t border-emerald-900">
                  <span className="text-xs font-bold text-amber-200 block">O que vem neste combo:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-100">
                    {recommendation.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <a
                  href={generateQuizWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-base px-8 py-4 rounded-2xl shadow-lg transition"
                >
                  <MessageCircle className="w-5 h-5 fill-current text-emerald-900" />
                  <span>PEDIR ESTE COMBO NO WHATSAPP NOW</span>
                </a>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
