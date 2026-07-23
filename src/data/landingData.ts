import { Product, Testimonial, FaqItem } from '../types';

export const BRAND_INFO = {
  name: 'Dona Abobrinha',
  tagline: 'Saudáveis e cheios de sabor!',
  whatsappNumber: '5511997921609', // Formatted for direct WhatsApp link
  whatsappDisplay: '(11) 99792-1609',
  instagram: '@_donaabobrinha',
  location: 'São Paulo e Região - Entregas Diárias',
  pillars: [
    { title: '100% Sem Glúten', desc: 'Cozinha segura, sem risco de contaminação cruzada.' },
    { title: 'Sem Conservantes', desc: 'Ingredientes naturais e frescos, como feitos em casa.' },
    { title: 'Adoçados com Fruta ou Mel', desc: 'Zero açúcar refinado, zero adoçantes artificiais.' }
  ]
};

export const PRODUCTS: Product[] = [
  {
    id: 'muffin-espinafre',
    name: 'Muffin de Espinafre com Queijo Leve',
    category: 'muffins',
    price: 12.90,
    description: 'Salgado macio, rico em fibras e proteínas. Perfeito para o lanche da tarde prático e nutritivo.',
    badges: ['Sem Glúten', 'Sem Conservantes', 'Proteico'],
    image: 'https://images.unsplash.com/photo-1587536849024-da88f7229f38?auto=format&fit=crop&q=80&w=600',
    calories: '140 kcal',
    weight: '100g',
    popular: true
  },
  {
    id: 'muffin-frango-cenoura',
    name: 'Muffin de Frango Desfiado e Cenoura',
    category: 'muffins',
    price: 13.90,
    description: 'Frango artesanal temperado com ervas naturais e massa fofinha sem glúten.',
    badges: ['Sem Glúten', 'Alto Valor Proteico', 'Artesanal'],
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=600',
    calories: '165 kcal',
    weight: '110g',
    popular: true
  },
  {
    id: 'cookies-tamaras-cacau',
    name: 'Cookies de Aveia, Tâmaras e Cacau 70%',
    category: 'doces',
    price: 16.00,
    description: 'Croque por fora, macio por dentro. Adoçado exclusivamente com tâmaras orgânicas.',
    badges: ['Adoçado com Fruta', 'Sem Glúten', 'Zero Açúcar Refinado'],
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600',
    calories: '180 kcal / porção',
    weight: '120g',
    popular: true
  },
  {
    id: 'doce-banana-mel',
    name: 'Bolo de Banana com Mel e Nozes Pecã',
    category: 'doces',
    price: 18.50,
    description: 'Fatia generosa e aromática, preparada com bananas d’água maduras, mel puro e especiarias.',
    badges: ['Adoçado com Mel e Fruta', 'Sem Glúten', 'Sem Leite'],
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&q=80&w=600',
    calories: '190 kcal',
    weight: '130g'
  },
  {
    id: 'combo-semana-saudavel',
    name: 'Kit Semana Leve (10 Lanches Variados)',
    category: 'combos',
    price: 129.90,
    description: '5 Muffins Salgados Sortidos + 5 Doces Funcionais (Cookies e Bolinhos). Praticidade total para a semana!',
    badges: ['Melhor Custo-Benefício', 'Frete Promocional', 'Congelamento Prático'],
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600',
    calories: 'Variado',
    weight: '10 Unidades',
    popular: true
  },
  {
    id: 'combo-fit-moms',
    name: 'Combo Família & Crianças (8 Unidades)',
    category: 'combos',
    price: 99.00,
    description: 'Lanches nutritivos e saborosos testados e aprovados pelos pequenos. Zero açúcar refinado!',
    badges: ['Ideal para Lancheira', '100% Natural', 'Sem Glúten'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    calories: 'Variado',
    weight: '8 Unidades'
  },
  {
    id: 'snack-grao-bico-crocante',
    name: 'Grão de Bico Crocante com Páprica Defumada',
    category: 'salgados',
    price: 11.50,
    description: 'Snack crocante assado no forno, temperado com páprica, azeite extra virgem e sal do Havaí.',
    badges: ['Sem Glúten', 'Vegano', 'Proteína Vegetal'],
    image: 'https://images.unsplash.com/photo-1514944288352-18d7178450f1?auto=format&fit=crop&q=80&w=600',
    calories: '120 kcal',
    weight: '80g'
  },
  {
    id: 'pao-queijo-funcional',
    name: 'Pão de Mandioquinha com Sementes',
    category: 'salgados',
    price: 14.90,
    description: 'A alternativa perfeita ao pão tradicional. Massa elástica, quentinha e sem derivados de trigo.',
    badges: ['Sem Glúten', 'Sem Leite', 'Artesanal'],
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=600',
    calories: '150 kcal',
    weight: '120g'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Fernanda Bragança',
    handle: '@fernanda.braganutri',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    role: 'Nutricionista Funcional',
    content: 'Já é um sucesso! Indico de olhos fechados para todos os meus pacientes. Encontrar lanches sem glúten reais, saborosos e sem açúcar refinado era um desafio enorme na rotina corrida.',
    rating: 5,
    featured: true
  },
  {
    id: '2',
    name: 'Camila Estilosa',
    handle: '@euestilosa',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    role: 'Criadora de Conteúdo & Mãe',
    content: 'É perfeito!! Eu amei!!! Os cookies de tâmaras salvaram meu lanche da tarde na correria e os muffins de espinafre viraram o lanche favorito do meu filho.',
    rating: 5,
    featured: true
  },
  {
    id: '3',
    name: 'Juliana Mendes',
    handle: '@jumendes.fit',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    role: 'Atleta Amadora & Celiaca',
    content: 'Sensacional! Como sou celíaca, tenho pavor de contaminação cruzada. A Dona Abobrinha me trouxe paz de espírito e um sabor caseiro inexplicável.',
    rating: 5
  }
];

export const FAQS: FaqItem[] = [
  {
    category: 'Ingredientes & Restrições',
    question: 'Os produtos realmente não contêm glúten?',
    answer: 'Sim! Toda a nossa produção é realizada em ambiente estritamente livre de glúten, garantindo total segurança para celíacos e sensíveis ao glúten.'
  },
  {
    category: 'Ingredientes & Restrições',
    question: 'Como os doces são adoçados?',
    answer: 'Não usamos açúcar refinado nem adoçantes artificiais. Nossos doces e cookies são adoçados naturalmente com frutas maduras (como tâmaras e bananas) ou mel puro de florada silvestre.'
  },
  {
    category: 'Conservação',
    question: 'Qual a validade dos lanches e como armazenar?',
    answer: 'Por serem 100% sem conservantes, duram até 4 dias sob refrigeração e até 60 dias congelados. Podem ir direto do freezer para a airfryer ou micro-ondas!'
  },
  {
    category: 'Entregas & Pedidos',
    question: 'Como funciona a entrega e o pagamento?',
    answer: 'Fazemos entregas agendadas na região. Você escolhe seus lanches no cardápio online, o pedido é enviado direto para o nosso WhatsApp e combinamos a entrega mais conveniente.'
  }
];
