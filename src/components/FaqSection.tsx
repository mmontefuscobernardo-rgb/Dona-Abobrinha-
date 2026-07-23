import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS, BRAND_INFO } from '../data/landingData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-stone-50 border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-10">
          <span className="bg-amber-200 text-amber-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
            Tire Suas Dúvidas
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-emerald-950 font-serif tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Respostas transparentes para você fazer seu pedido com total tranquilidade.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden transition"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 text-left font-bold text-emerald-950 text-base flex items-center justify-between gap-4 hover:bg-stone-50 transition"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-emerald-700 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-stone-600 leading-relaxed border-t border-stone-100 bg-stone-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout for Extra Doubts */}
        <div className="mt-10 text-center bg-emerald-100/70 p-6 rounded-2xl border border-emerald-200 space-y-3">
          <p className="text-sm font-bold text-emerald-950">
            Ainda tem alguma dúvida específica sobre ingredientes ou entregas?
          </p>
          <a
            href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent('Olá Dona Abobrinha! Tenho uma dúvida sobre os lanches antes de pedir.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-xs"
          >
            <MessageCircle className="w-4 h-4 fill-current text-emerald-200" />
            <span>Falar com o Atendimento no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
