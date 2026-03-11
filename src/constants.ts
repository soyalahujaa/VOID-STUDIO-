import { Product, Collection } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ESSENTIAL OVERSIZED TEE',
    price: 45,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    category: 'Oversized Fits',
    description: 'Heavyweight cotton, dropped shoulders, relaxed fit.'
  },
  {
    id: '2',
    name: 'MINIMAL LOGO TEE',
    price: 38,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    category: 'Minimal Basics',
    description: 'Clean aesthetics with a subtle embroidered logo.'
  },
  {
    id: '3',
    name: 'CYBERPUNK GRAPHIC TEE',
    price: 52,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    category: 'Graphic Tees',
    description: 'Limited edition digital print on premium jersey.'
  },
  {
    id: '4',
    name: 'STREET ARCHIVE TEE',
    price: 48,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    category: 'Streetwear',
    description: 'Vintage wash with distressed edges for a lived-in feel.'
  },
  {
    id: '5',
    name: 'MONOCHROME BOX TEE',
    price: 42,
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1000&auto=format&fit=crop',
    category: 'Minimal Basics',
    description: 'Structured fit with a clean monochrome box print.'
  },
  {
    id: '6',
    name: 'ABSTRACT FORM TEE',
    price: 55,
    image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=1000&auto=format&fit=crop',
    category: 'Graphic Tees',
    description: 'Artistic expression meets high-quality streetwear.'
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'streetwear',
    name: 'STREETWEAR',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop',
    description: 'Raw energy and urban aesthetics.'
  },
  {
    id: 'minimal',
    name: 'MINIMAL BASICS',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1000&auto=format&fit=crop',
    description: 'The foundation of every wardrobe.'
  },
  {
    id: 'graphic',
    name: 'GRAPHIC TEES',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop',
    description: 'Wearable art for the modern era.'
  },
  {
    id: 'oversized',
    name: 'OVERSIZED FITS',
    image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=1000&auto=format&fit=crop',
    description: 'Comfort without compromising style.'
  }
];
