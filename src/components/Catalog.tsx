import React, { useState } from 'react';
import { ShoppingBag, Plus, Check, Sparkles, Filter, Info } from 'lucide-react';
import { PRODUCTS } from '../data/landingData';
import { Product } from '../types';

interface CatalogProps {
  onAddToCart: (product: Product) => void;
  cartProductIds: string[];
}

export const Catalog: React.FC<CatalogProps> = ({ onAddToCart, cartProductIds }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Todos os Lanches' },
    { id: 'muffins', label: 'Muffins Salgados' },
    { id: 'doces', label: 'Doces & Cookies Fit' },
    { id: 'combos', label: 'Combos da Semana' },
    { id: 'salgados', label: 'Snacks Salgados' },
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="cardapio" className="py-16 sm:py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="bg-emerald-100 text-emerald-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider inline-block">
              Cardápio Prático & Saudável
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-emerald-950 font-serif tracking-tight">
              Monte seu Pedido Personalizado
            </h2>
            <p className="text-sm sm:text-base text-stone-600">
              Escolha os itens de sua preferência abaixo e receba fresquinho ou congelado no WhatsApp.
            </p>
          </div>

          {/* Quick Notice */}
          <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-950 flex items-center gap-2 max-w-md">
            <Info className="w-5 h-5 text-amber-700 shrink-0" />
            <span>
              <strong>Dica de Praticidade:</strong> Nossos lanches duram até 60 dias no freezer e congelam super bem!
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-2xs ${
                activeCategory === cat.id
                  ? 'bg-emerald-800 text-amber-200 shadow-md scale-105'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-emerald-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = cartProductIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-stone-50 rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 relative"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-stone-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    {product.popular && (
                      <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase shadow-xs">
                        Mais Pedido 🔥
                      </span>
                    )}
                  </div>

                  {/* Weight / Calories Pill */}
                  {(product.weight || product.calories) && (
                    <div className="absolute bottom-3 right-3 bg-stone-950/80 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                      {product.weight} • {product.calories}
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {product.badges.map((b, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-bold text-emerald-950 text-base leading-snug group-hover:text-emerald-700 transition">
                      {product.name}
                    </h3>

                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price & Add Action */}
                  <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-xs text-stone-500 block font-medium">Preço</span>
                      <span className="text-lg font-black text-emerald-950">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all shadow-xs ${
                        isAdded
                          ? 'bg-amber-200 text-emerald-950 hover:bg-amber-300'
                          : 'bg-emerald-800 text-amber-100 hover:bg-emerald-900 active:scale-95'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-800" />
                          <span>Adicionado</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-amber-300" />
                          <span>Adicionar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
