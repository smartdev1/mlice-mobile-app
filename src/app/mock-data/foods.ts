import { Food } from '../core/models';

export const MOCK_FOODS: Food[] = [
  // Breakfast foods
  {
    id: 'f1',
    name: 'Flocons d\'avoine',
    servingSize: 40,
    servingUnit: 'g',
    nutrition: {
      calories: 150,
      carbs: 27,
      protein: 5,
      fat: 3,
      fiber: 4
    },
    category: 'cereals',
    imageUrl: 'assets/foods/oatmeal.jpg'
  },
  {
    id: 'f2',
    name: 'Yaourt grec nature',
    brand: 'Danone',
    servingSize: 150,
    servingUnit: 'g',
    nutrition: {
      calories: 100,
      carbs: 4,
      protein: 17,
      fat: 0.7,
      sugar: 4
    },
    category: 'dairy',
    imageUrl: 'assets/foods/greek-yogurt.jpg'
  },
  {
    id: 'f3',
    name: 'Banane',
    servingSize: 120,
    servingUnit: 'g',
    nutrition: {
      calories: 105,
      carbs: 27,
      protein: 1.3,
      fat: 0.4,
      fiber: 3.1
    },
    category: 'fruits',
    imageUrl: 'assets/foods/banana.jpg'
  },
  {
    id: 'f4',
    name: 'Pain complet',
    servingSize: 30,
    servingUnit: 'g',
    nutrition: {
      calories: 69,
      carbs: 12,
      protein: 4,
      fat: 1,
      fiber: 2
    },
    category: 'bread',
    imageUrl: 'assets/foods/bread.jpg'
  },
  {
    id: 'f5',
    name: 'Oeuf entier',
    servingSize: 50,
    servingUnit: 'g',
    nutrition: {
      calories: 78,
      carbs: 0.6,
      protein: 6,
      fat: 5,
    },
    category: 'protein',
    imageUrl: 'assets/foods/egg.jpg'
  },
  // Lunch/Dinner foods
  {
    id: 'f6',
    name: 'Blanc de poulet grillé',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 165,
      carbs: 0,
      protein: 31,
      fat: 3.6,
    },
    category: 'protein',
    imageUrl: 'assets/foods/chicken.jpg'
  },
  {
    id: 'f7',
    name: 'Riz basmati cuit',
    servingSize: 150,
    servingUnit: 'g',
    nutrition: {
      calories: 195,
      carbs: 45,
      protein: 4,
      fat: 0.4,
    },
    category: 'grains',
    imageUrl: 'assets/foods/rice.jpg'
  },
  {
    id: 'f8',
    name: 'Saumon grillé',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 208,
      carbs: 0,
      protein: 20,
      fat: 13,
    },
    category: 'protein',
    imageUrl: 'assets/foods/salmon.jpg'
  },
  {
    id: 'f9',
    name: 'Brocoli cuit',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 35,
      carbs: 7,
      protein: 2.4,
      fat: 0.4,
      fiber: 3.3
    },
    category: 'vegetables',
    imageUrl: 'assets/foods/broccoli.jpg'
  },
  {
    id: 'f10',
    name: 'Quinoa cuit',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 120,
      carbs: 21,
      protein: 4.4,
      fat: 1.9,
      fiber: 2.8
    },
    category: 'grains',
    imageUrl: 'assets/foods/quinoa.jpg'
  },
  {
    id: 'f11',
    name: 'Salade verte',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 15,
      carbs: 2.9,
      protein: 1.3,
      fat: 0.2,
      fiber: 1.8
    },
    category: 'vegetables',
    imageUrl: 'assets/foods/salad.jpg'
  },
  {
    id: 'f12',
    name: 'Avocat',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 160,
      carbs: 9,
      protein: 2,
      fat: 15,
      fiber: 7
    },
    category: 'fruits',
    imageUrl: 'assets/foods/avocado.jpg'
  },
  // Snacks
  {
    id: 'f13',
    name: 'Amandes',
    servingSize: 30,
    servingUnit: 'g',
    nutrition: {
      calories: 173,
      carbs: 6,
      protein: 6,
      fat: 15,
      fiber: 3.5
    },
    category: 'nuts',
    imageUrl: 'assets/foods/almonds.jpg'
  },
  {
    id: 'f14',
    name: 'Pomme',
    servingSize: 180,
    servingUnit: 'g',
    nutrition: {
      calories: 95,
      carbs: 25,
      protein: 0.5,
      fat: 0.3,
      fiber: 4.4
    },
    category: 'fruits',
    imageUrl: 'assets/foods/apple.jpg'
  },
  {
    id: 'f15',
    name: 'Fromage blanc 0%',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 45,
      carbs: 4,
      protein: 7,
      fat: 0.1,
    },
    category: 'dairy',
    imageUrl: 'assets/foods/cottage-cheese.jpg'
  },
  // Barcode products
  {
    id: 'f16',
    name: 'Barres protéinées',
    brand: 'Protein Plus',
    barcode: '3760020507350',
    servingSize: 45,
    servingUnit: 'g',
    nutrition: {
      calories: 170,
      carbs: 18,
      protein: 15,
      fat: 5,
    },
    category: 'snacks',
    imageUrl: 'assets/foods/protein-bar.jpg'
  },
  {
    id: 'f17',
    name: 'Smoothie vert',
    brand: 'Innocent',
    barcode: '5038862340120',
    servingSize: 250,
    servingUnit: 'ml',
    nutrition: {
      calories: 135,
      carbs: 30,
      protein: 2,
      fat: 0.5,
    },
    category: 'drinks',
    imageUrl: 'assets/foods/smoothie.jpg'
  },
  {
    id: 'f18',
    name: 'Pâtes complètes cuites',
    servingSize: 150,
    servingUnit: 'g',
    nutrition: {
      calories: 174,
      carbs: 37,
      protein: 7,
      fat: 1,
      fiber: 4
    },
    category: 'grains',
    imageUrl: 'assets/foods/pasta.jpg'
  },
  {
    id: 'f19',
    name: 'Tofu nature',
    servingSize: 100,
    servingUnit: 'g',
    nutrition: {
      calories: 76,
      carbs: 1.9,
      protein: 8,
      fat: 4.8,
    },
    category: 'protein',
    imageUrl: 'assets/foods/tofu.jpg'
  },
  {
    id: 'f20',
    name: 'Lait d\'amande',
    brand: 'Alpro',
    servingSize: 200,
    servingUnit: 'ml',
    nutrition: {
      calories: 26,
      carbs: 0.2,
      protein: 0.8,
      fat: 2.2,
    },
    category: 'dairy',
    imageUrl: 'assets/foods/almond-milk.jpg'
  }
];

export const BARCODE_PRODUCTS: Record<string, Food> = {
  '3760020507350': MOCK_FOODS.find(f => f.barcode === '3760020507350')!,
  '5038862340120': MOCK_FOODS.find(f => f.barcode === '5038862340120')!,
};
