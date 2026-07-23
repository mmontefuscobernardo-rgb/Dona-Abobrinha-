export interface Product {
  id: string;
  name: string;
  category: 'muffins' | 'doces' | 'combos' | 'salgados';
  price: number;
  description: string;
  badges: string[];
  image: string;
  calories?: string;
  weight?: string;
  popular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  handle?: string;
  avatar: string;
  role: string;
  content: string;
  rating: number;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface QuizState {
  objective: string;
  routine: string;
  preference: string;
}
