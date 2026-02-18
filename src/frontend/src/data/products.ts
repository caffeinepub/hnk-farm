import type { FruitType } from '../backend';

export interface Product {
  id: string;
  name: string;
  category: 'apple' | 'pear' | 'plum';
  harvestWindow: string;
  harvestMonth: string;
  tastingNotes: string;
  elevation: string;
  limitedHarvest: boolean;
  image: string;
  description: string;
  fruitType: FruitType;
}

export const products: Product[] = [
  {
    id: 'estate-royal-apple',
    name: 'Estate Royal Apple',
    category: 'apple',
    harvestWindow: 'September – October',
    harvestMonth: 'September',
    tastingNotes: 'Crisp acidity. Honeyed finish.',
    elevation: 'Grown at 6,500 ft elevation',
    limitedHarvest: true,
    image: '/assets/generated/hnk-product-apple.dim_1400x1400.png',
    description: 'Our signature apple, cultivated with four decades of pesticide-free farming wisdom.',
    fruitType: { __kind__: 'apples', apples: null },
  },
  {
    id: 'himalayan-pear',
    name: 'Himalayan Pear',
    category: 'pear',
    harvestWindow: 'August – September',
    harvestMonth: 'August',
    tastingNotes: 'Delicate sweetness. Floral notes.',
    elevation: 'Grown at 6,500 ft elevation',
    limitedHarvest: true,
    image: '/assets/generated/hnk-product-pear.dim_1400x1400.png',
    description: 'Tender pears nurtured in the mountain air, offering a refined taste of the Himalayas.',
    fruitType: { __kind__: 'pears', pears: null },
  },
  {
    id: 'mountain-plum',
    name: 'Mountain Plum',
    category: 'plum',
    harvestWindow: 'July – August',
    harvestMonth: 'July',
    tastingNotes: 'Rich depth. Balanced tartness.',
    elevation: 'Grown at 6,500 ft elevation',
    limitedHarvest: false,
    image: '/assets/generated/hnk-product-plum.dim_1400x1400.png',
    description: 'Deep-hued plums that capture the essence of our mountain terroir.',
    fruitType: { __kind__: 'plums', plums: null },
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: 'apple' | 'pear' | 'plum'): Product[] {
  return products.filter((p) => p.category === category);
}
