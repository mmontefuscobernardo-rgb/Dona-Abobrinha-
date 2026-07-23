import React from 'react';
import { Instagram, MapPin, Clock, Phone, Heart } from 'lucide-react';
import { BRAND_INFO } from '../data/landingData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-950 text-stone-300 py-12 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-emerald-900">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-800 text-amber-300 flex items-center justify-center font-bold text-xl border border-emerald-700">
                🥒
              </div>
              <span className="font-serif font-extrabold text-2xl text-amber-100">
                {BRAND_INFO.name}
              </span>
            </div>

            <p className="text-xs text-stone-300 max-w-sm leading-relaxed">
              Lanches artesanais, 100% sem glúten, sem conservantes e adoçados naturalmente com frutas e mel. Saúde com sabor de verdade!
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://instagram.com/${BRAND_INFO.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold bg-emerald-900 hover:bg-emerald-800 text-amber-300 px-3 py-1.5 rounded-lg transition border border-emerald-800"
              >
                <Instagram className="w-4 h-4 text-amber-300" />
                <span>{BRAND_INFO.instagram}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-amber-200 text-sm font-serif">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <a href="#hero" className="hover:text-amber-300 transition">Início</a>
              </li>
              <li>
                <a href="#pilares" className="hover:text-amber-300 transition">Diferenciais</a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-amber-300 transition">Cardápio</a>
              </li>
              <li>
                <a href="#historia" className="hover:text-amber-300 transition">Nossa História</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-300 transition">Dúvidas Frequentes</a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="font-bold text-amber-200 text-sm font-serif">
              Atendimento & Entregas
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Segunda a Sábado: 08h às 18h</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1 text-stone-400">
            Feito com <Heart className="w-3.5 h-3.5 text-amber-400 fill-current" /> para quem busca vida saudável.
          </p>
        </div>

      </div>
    </footer>
  );
};
