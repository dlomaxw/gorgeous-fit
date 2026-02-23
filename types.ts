export enum Category {
  WOMEN = 'WOMEN',
  MEN = 'MEN',
  ACCESSORIES = 'ACCESSORIES'
}

export interface ProductItem {
  id: string;
  name: string;
  category: Category;
  image: string;
  price: string;
  description: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  items: string[];
}

export interface GrowthData {
  month: string;
  customers: number;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}