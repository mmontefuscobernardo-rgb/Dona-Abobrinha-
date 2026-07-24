import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionPillars } from './components/SolutionPillars';
import { Catalog } from './components/Catalog';
import { StorySection } from './components/StorySection';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { CtaFinal } from './components/CtaFinal';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { InteractiveBackground } from './components/InteractiveBackground';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { Product, CartItem } from './types';
import { BRAND_INFO } from './data/landingData';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigateSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartTotalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-emerald-950 selection:bg-amber-300 selection:text-emerald-950 relative overflow-x-hidden">
      
      {/* Canvas Floating Interactive Background */}
      <InteractiveBackground />

      {/* Top Navbar */}
      <Navbar
        cartCount={cartTotalItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section (1st Fold) */}
        <Hero onExploreClick={() => handleNavigateSection('cardapio')} />

        {/* 2. Problem Section */}
        <ProblemSection />

        {/* 3. Solution & 3 Pillars */}
        <SolutionPillars />

        {/* 4. Interactive Product Catalog */}
        <Catalog
          onAddToCart={handleAddToCart}
          cartProductIds={cart.map((item) => item.product.id)}
        />

        {/* 5. Brand Story ("Como surgiu a Dona Abobrinha") */}
        <StorySection />

        {/* 6. Diagnostic Quiz ("Descubra seu Combo Ideal") */}
        <InteractiveQuiz />

        {/* 7. Testimonials & Social Proof */}
        <Testimonials />

        {/* 8. FAQ Accordion */}
        <FaqSection />

        {/* 9. Final High Urgency CTA */}
        <CtaFinal />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Sticky Floating WhatsApp Button & Cart Badge (Follows page scroll on all devices) */}
      <FloatingWhatsapp
        cartCount={cartTotalItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

    </div>
  );
}
