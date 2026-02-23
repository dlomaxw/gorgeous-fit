import { Category, Feature, ProductItem, RoadmapPhase, GrowthData } from './types';

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Community', href: '/community' },
  { label: 'Contact', href: '/contact' },
];

export const FEATURES: Feature[] = [
  {
    title: 'African Fit',
    description: 'Designed specifically for African body types.',
    icon: 'UserCheck'
  },
  {
    title: 'Premium Value',
    description: 'High-end feel at accessible prices.',
    icon: 'DollarSign'
  },
  {
    title: 'Durable Fabric',
    description: 'Sweat-resistant and built for intensity.',
    icon: 'Shield'
  },
  {
    title: 'Versatile Style',
    description: 'Looks great in the gym and on the street.',
    icon: 'Zap'
  },
  {
    title: 'Rwanda Made',
    description: 'Proudly built for the local community.',
    icon: 'Heart'
  }
];

export const PRODUCTS: ProductItem[] = [
  // Women's Collection
  { 
    id: 'w1', 
    name: 'Red Power Set', 
    category: Category.WOMEN, 
    image: 'https://images.unsplash.com/photo-1596356453261-0d265ae2520a?auto=format&fit=crop&q=80&w=800',
    price: '35,000 RWF',
    description: 'Stand out with confidence. High-waisted compression leggings matched with a supportive sports bra. Sweat-wicking fabric keeps you dry during intense workouts.'
  },
  { 
    id: 'w2', 
    name: 'Teal Confidence Set', 
    category: Category.WOMEN, 
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    price: '35,000 RWF',
    description: 'Seamless technology meets vibrant style. Designed for flexibility and comfort, this set moves with your body.'
  },
  { 
    id: 'w3', 
    name: 'Midnight Black Set', 
    category: Category.WOMEN, 
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    price: '32,000 RWF',
    description: 'The essential black set every wardrobe needs. Squat-proof, sleek, and perfect for both the gym and errands.'
  },
  { 
    id: 'w4', 
    name: 'Peach Sunset Set', 
    category: Category.WOMEN, 
    image: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f5?auto=format&fit=crop&q=80&w=800',
    price: '35,000 RWF',
    description: 'Soft, breathable, and supportive. The Peach Sunset set brings a pop of color to your routine with a flattering fit.'
  },
  
  // Accessories
  { 
    id: 'a1', 
    name: 'Hydration Pro Belt', 
    category: Category.ACCESSORIES, 
    image: 'https://images.unsplash.com/photo-1552674605-46d50ced17b5?auto=format&fit=crop&q=80&w=800',
    price: '15,000 RWF',
    description: 'Keep your essentials close. Features dual water bottle holders, a secure phone pocket, and reflective strips for night runs.'
  },

  // Men's Collection
  { 
    id: 'm1', 
    name: 'Compression Tee', 
    category: Category.MEN, 
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    price: '18,000 RWF',
    description: 'Muscle-enhancing fit with breathable mesh panels. Designed for peak performance.'
  },
  { 
    id: 'm2', 
    name: 'Training Joggers', 
    category: Category.MEN, 
    image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&q=80&w=800',
    price: '25,000 RWF',
    description: 'Lightweight and tapered. Perfect for lifting, running, or lounging. Zipper pockets included.'
  },
  { 
    id: 'm3', 
    name: 'Tech Shorts', 
    category: Category.MEN, 
    image: 'https://images.unsplash.com/photo-1590239026938-161b40285a21?auto=format&fit=crop&q=80&w=800',
    price: '20,000 RWF',
    description: 'Quick-dry fabric with a 7-inch inseam. Built for mobility and speed.'
  },
  { 
    id: 'm4', 
    name: 'Performance Hoodie', 
    category: Category.MEN, 
    image: 'https://images.unsplash.com/photo-1556817405-6e7cbeab3419?auto=format&fit=crop&q=80&w=800',
    price: '28,000 RWF',
    description: 'Warm up in style. Athletic cut hoodie that keeps you warm without overheating.'
  },
];

export const ROADMAP: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Launch & Dominate Kigali',
    items: ['Social visibility', 'Gym partnerships', '1,000 active customers']
  },
  {
    phase: 'Phase 2',
    title: 'Expand & Digitize',
    items: ['Limited drops', 'East Africa delivery', 'Full E-commerce']
  },
  {
    phase: 'Phase 3',
    title: 'Lead & Scale',
    items: ['#1 Sportswear brand', 'Physical showroom', 'Regional exports']
  }
];

export const GROWTH_DATA: GrowthData[] = [
  { month: 'Jan', customers: 120 },
  { month: 'Feb', customers: 300 },
  { month: 'Mar', customers: 550 },
  { month: 'Apr', customers: 800 },
  { month: 'May', customers: 1000 },
  { month: 'Jun', customers: 1400 },
];