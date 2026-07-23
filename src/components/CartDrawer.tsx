import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, MessageCircle, Sparkles, MapPin, Calendar, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { BRAND_INFO } from '../data/landingData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [neighborhood, setNeighborhood] = useState('');
  const [preferredDate, setPreferredDate] = useState('Hoje / O mais rápido');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Build WhatsApp message
    let message = `*NOVO PEDIDO DE LANCHES - DONA ABOBRINHA* 🥒\n\n`;
    message += `*Itens Selecionados:*\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.quantity}x ${item.product.name} - R$ ${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
    });

    message += `\n*Total dos Produtos:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;

    if (neighborhood) {
      message += `*Bairro/Região de Entrega:* ${neighborhood}\n`;
    }

    message += `*Preferência de Envio:* ${preferredDate}\n\n`;
    message += `Por favor, confirmem a disponibilidade e dados para pagamento! Obrigado! 😊`;

    const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-xs flex justify-end">
      
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-stone-50 h-full shadow-2xl flex flex-col justify-between z-10 animate-slideInRight border-l border-emerald-900/10">
        
        {/* Header */}
        <div className="p-5 bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-800 rounded-xl">
              <ShoppingBag className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-amber-100">
                Seu Pedido Saudável
              </h3>
              <p className="text-xs text-emerald-200">
                {cartItems.length} {cartItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto text-2xl">
                🥒
              </div>
              <h4 className="font-bold text-emerald-950 text-base">
                Seu carrinho está vazio
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore nosso cardápio e escolha seus muffins, cookies e bolinhos sem glúten favoritos!
              </p>
              <button
                onClick={onClose}
                className="mt-2 text-xs font-bold bg-emerald-800 text-amber-100 px-4 py-2.5 rounded-xl hover:bg-emerald-900 transition"
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-2xs flex items-center gap-3"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-stone-100"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-emerald-950 text-xs truncate">
                      {item.product.name}
                    </h4>
                    <span className="text-xs font-black text-emerald-800 block mt-0.5">
                      R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                    </span>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-emerald-950 flex items-center justify-center font-bold text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>

                      <span className="text-xs font-extrabold text-emerald-950 w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-emerald-950 flex items-center justify-center font-bold text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-2 text-stone-400 hover:text-red-600 transition"
                    title="Remover item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="pt-4 border-t border-stone-200 space-y-3">
              <span className="text-xs font-bold text-emerald-950 block">
                Dados para o Envio (Opcional):
              </span>

              <div className="space-y-2">
                <div className="relative">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Seu Bairro / Cidade"
                    className="w-full text-xs pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-hidden font-medium"
                  />
                </div>

                <div className="relative">
                  <Calendar className="w-4 h-4 text-emerald-700 absolute left-3 top-3" />
                  <select
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-600 outline-hidden font-medium"
                  >
                    <option value="Hoje / O mais rápido">Preferência: Envio Mais Rápido</option>
                    <option value="Programado para o Fim de Semana">Programado para o Fim de Semana</option>
                    <option value="Combo Semanal Agendado">Agendar para Segunda-feira</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout Action */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-white border-t border-stone-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-500 font-bold uppercase tracking-wider">
                Total do Pedido:
              </span>
              <span className="text-2xl font-black text-emerald-950 font-serif">
                R$ {subtotal.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm py-4 rounded-xl shadow-lg hover:shadow-xl transition active:scale-98"
            >
              <MessageCircle className="w-5 h-5 fill-current text-emerald-200" />
              <span>ENVIAR PEDIDO NO WHATSAPP</span>
            </button>

            <p className="text-[10px] text-center text-stone-500 flex items-center justify-center gap-1">
              <CheckCircle className="w-3 h-3 text-emerald-600" />
              Ao clicar, você será direcionado para o chat oficial da Dona Abobrinha
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
