import { Recipe } from '../core/models';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Bowl Petit-Déjeuner Énergétique',
    description: 'Un bowl nutritif et coloré pour bien commencer la journée avec des flocons d\'avoine, fruits frais et superaliments.',
    imageUrl: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400',
    category: 'breakfast',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 5,
    servings: 1,
    ingredients: [
      { name: 'Flocons d\'avoine', quantity: 50, unit: 'g' },
      { name: 'Lait d\'amande', quantity: 150, unit: 'ml' },
      { name: 'Banane', quantity: 1, unit: 'pièce' },
      { name: 'Myrtilles', quantity: 50, unit: 'g' },
      { name: 'Graines de chia', quantity: 10, unit: 'g' },
      { name: 'Miel', quantity: 1, unit: 'c. à café' }
    ],
    instructions: [
      'Faire chauffer le lait d\'amande dans une casserole.',
      'Ajouter les flocons d\'avoine et cuire 3-4 minutes.',
      'Verser dans un bol.',
      'Couper la banane en rondelles.',
      'Garnir avec les fruits et les graines de chia.',
      'Ajouter un filet de miel.'
    ],
    nutrition: {
      calories: 380,
      carbs: 65,
      protein: 10,
      fat: 8,
      fiber: 9
    },
    isPremium: false,
    tags: ['healthy', 'quick', 'vegetarian'],
    createdAt: new Date('2024-01-10')
  },
  {
    id: 'r2',
    title: 'Salade Buddha Bowl',
    description: 'Un bowl équilibré avec quinoa, légumes grillés, avocat et sauce tahini maison.',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    category: 'lunch',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 25,
    servings: 2,
    ingredients: [
      { name: 'Quinoa', quantity: 150, unit: 'g' },
      { name: 'Pois chiches', quantity: 200, unit: 'g' },
      { name: 'Avocat', quantity: 1, unit: 'pièce' },
      { name: 'Patate douce', quantity: 200, unit: 'g' },
      { name: 'Épinards frais', quantity: 100, unit: 'g' },
      { name: 'Tahini', quantity: 2, unit: 'c. à soupe' },
      { name: 'Citron', quantity: 1, unit: 'pièce' }
    ],
    instructions: [
      'Cuire le quinoa selon les instructions.',
      'Couper la patate douce en cubes et rôtir au four 20 min à 200°C.',
      'Égoutter et rincer les pois chiches.',
      'Préparer la sauce : mélanger tahini, jus de citron et eau.',
      'Disposer tous les ingrédients dans un bol.',
      'Arroser de sauce tahini.'
    ],
    nutrition: {
      calories: 520,
      carbs: 58,
      protein: 18,
      fat: 24,
      fiber: 14
    },
    isPremium: false,
    tags: ['vegan', 'high-protein', 'meal-prep'],
    createdAt: new Date('2024-01-12')
  },
  {
    id: 'r3',
    title: 'Saumon Teriyaki & Légumes',
    description: 'Pavé de saumon glacé au teriyaki maison avec des légumes de saison vapeur.',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    category: 'dinner',
    difficulty: 'medium',
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      { name: 'Pavés de saumon', quantity: 300, unit: 'g' },
      { name: 'Sauce soja', quantity: 3, unit: 'c. à soupe' },
      { name: 'Miel', quantity: 2, unit: 'c. à soupe' },
      { name: 'Brocoli', quantity: 200, unit: 'g' },
      { name: 'Riz basmati', quantity: 150, unit: 'g' },
      { name: 'Gingembre frais', quantity: 1, unit: 'c. à café' },
      { name: 'Graines de sésame', quantity: 1, unit: 'c. à soupe' }
    ],
    instructions: [
      'Mélanger sauce soja, miel et gingembre râpé.',
      'Mariner le saumon 10 minutes.',
      'Cuire le riz et le brocoli vapeur.',
      'Saisir le saumon 4 min de chaque côté.',
      'Verser le reste de marinade et glacer.',
      'Servir avec riz et légumes, parsemer de sésame.'
    ],
    nutrition: {
      calories: 485,
      carbs: 42,
      protein: 35,
      fat: 18,
    },
    isPremium: false,
    tags: ['omega-3', 'high-protein', 'asian'],
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'r4',
    title: 'Smoothie Bowl Tropical',
    description: 'Un smoothie bowl rafraîchissant aux fruits exotiques, parfait pour l\'été.',
    imageUrl: 'https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=400',
    category: 'breakfast',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 0,
    servings: 1,
    ingredients: [
      { name: 'Mangue surgelée', quantity: 100, unit: 'g' },
      { name: 'Banane', quantity: 1, unit: 'pièce' },
      { name: 'Lait de coco', quantity: 100, unit: 'ml' },
      { name: 'Granola', quantity: 30, unit: 'g' },
      { name: 'Noix de coco râpée', quantity: 10, unit: 'g' },
      { name: 'Fruits de la passion', quantity: 1, unit: 'pièce' }
    ],
    instructions: [
      'Mixer mangue, banane et lait de coco jusqu\'à consistance épaisse.',
      'Verser dans un bol.',
      'Garnir de granola et noix de coco.',
      'Ajouter la pulpe du fruit de la passion.'
    ],
    nutrition: {
      calories: 420,
      carbs: 72,
      protein: 6,
      fat: 14,
      fiber: 8
    },
    isPremium: true,
    tags: ['tropical', 'refreshing', 'vegan'],
    createdAt: new Date('2024-01-18')
  },
  {
    id: 'r5',
    title: 'Poulet Grillé Méditerranéen',
    description: 'Escalopes de poulet marinées aux herbes méditerranéennes avec légumes rôtis.',
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400',
    category: 'dinner',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 30,
    servings: 2,
    ingredients: [
      { name: 'Blancs de poulet', quantity: 300, unit: 'g' },
      { name: 'Huile d\'olive', quantity: 2, unit: 'c. à soupe' },
      { name: 'Citron', quantity: 1, unit: 'pièce' },
      { name: 'Ail', quantity: 2, unit: 'gousses' },
      { name: 'Courgettes', quantity: 200, unit: 'g' },
      { name: 'Tomates cerises', quantity: 150, unit: 'g' },
      { name: 'Origan', quantity: 1, unit: 'c. à café' }
    ],
    instructions: [
      'Mariner le poulet dans l\'huile, citron, ail et origan.',
      'Couper les légumes en morceaux.',
      'Disposer légumes sur une plaque, assaisonner.',
      'Griller le poulet 6-7 min de chaque côté.',
      'Rôtir les légumes 20 min au four.',
      'Servir ensemble.'
    ],
    nutrition: {
      calories: 380,
      carbs: 12,
      protein: 42,
      fat: 18,
    },
    isPremium: false,
    tags: ['mediterranean', 'high-protein', 'low-carb'],
    createdAt: new Date('2024-01-20')
  },
  {
    id: 'r6',
    title: 'Energy Balls Cacao',
    description: 'Des boules d\'énergie sans cuisson au cacao et dattes, parfaites pour le goûter.',
    imageUrl: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400',
    category: 'snack',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 0,
    servings: 12,
    ingredients: [
      { name: 'Dattes Medjool', quantity: 200, unit: 'g' },
      { name: 'Amandes', quantity: 100, unit: 'g' },
      { name: 'Cacao en poudre', quantity: 2, unit: 'c. à soupe' },
      { name: 'Flocons d\'avoine', quantity: 50, unit: 'g' },
      { name: 'Beurre d\'amande', quantity: 2, unit: 'c. à soupe' }
    ],
    instructions: [
      'Mixer les amandes en poudre grossière.',
      'Ajouter les dattes dénoyautées et mixer.',
      'Incorporer cacao, avoine et beurre d\'amande.',
      'Former des boules avec les mains.',
      'Réfrigérer 30 minutes avant de déguster.'
    ],
    nutrition: {
      calories: 95,
      carbs: 14,
      protein: 2,
      fat: 4,
      fiber: 2
    },
    isPremium: true,
    tags: ['no-bake', 'meal-prep', 'healthy-snack'],
    createdAt: new Date('2024-01-22')
  },
  {
    id: 'r7',
    title: 'Wrap Avocat & Poulet',
    description: 'Un wrap frais et protéiné avec avocat crémeux et poulet grillé.',
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
    category: 'lunch',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 10,
    servings: 1,
    ingredients: [
      { name: 'Tortilla complète', quantity: 1, unit: 'pièce' },
      { name: 'Blanc de poulet', quantity: 100, unit: 'g' },
      { name: 'Avocat', quantity: 0.5, unit: 'pièce' },
      { name: 'Tomate', quantity: 1, unit: 'pièce' },
      { name: 'Salade', quantity: 30, unit: 'g' },
      { name: 'Fromage frais', quantity: 30, unit: 'g' }
    ],
    instructions: [
      'Griller le poulet et le trancher.',
      'Écraser l\'avocat avec sel et citron.',
      'Étaler l\'avocat sur la tortilla.',
      'Ajouter poulet, tomate et salade.',
      'Rouler fermement.',
      'Couper en deux et servir.'
    ],
    nutrition: {
      calories: 450,
      carbs: 35,
      protein: 32,
      fat: 22,
    },
    isPremium: false,
    tags: ['quick', 'portable', 'balanced'],
    createdAt: new Date('2024-01-25')
  },
  {
    id: 'r8',
    title: 'Pancakes Protéinés',
    description: 'Des pancakes moelleux enrichis en protéines pour un petit-déjeuner gourmand et nutritif.',
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
    category: 'breakfast',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: 'Flocons d\'avoine', quantity: 80, unit: 'g' },
      { name: 'Banane', quantity: 1, unit: 'pièce' },
      { name: 'Oeufs', quantity: 2, unit: 'pièces' },
      { name: 'Whey protein vanille', quantity: 30, unit: 'g' },
      { name: 'Lait', quantity: 100, unit: 'ml' },
      { name: 'Myrtilles', quantity: 50, unit: 'g' }
    ],
    instructions: [
      'Mixer tous les ingrédients sauf les myrtilles.',
      'Chauffer une poêle antiadhésive.',
      'Verser des petites quantités de pâte.',
      'Cuire 2 min de chaque côté.',
      'Servir avec les myrtilles fraîches.'
    ],
    nutrition: {
      calories: 340,
      carbs: 42,
      protein: 24,
      fat: 8,
    },
    isPremium: true,
    tags: ['high-protein', 'fitness', 'comfort-food'],
    createdAt: new Date('2024-01-28')
  },
  {
    id: 'r9',
    title: 'Soupe Detox Verte',
    description: 'Une soupe légère et détoxifiante aux légumes verts et gingembre.',
    imageUrl: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
    category: 'dinner',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: [
      { name: 'Courgettes', quantity: 400, unit: 'g' },
      { name: 'Épinards', quantity: 200, unit: 'g' },
      { name: 'Brocoli', quantity: 200, unit: 'g' },
      { name: 'Oignon', quantity: 1, unit: 'pièce' },
      { name: 'Bouillon de légumes', quantity: 800, unit: 'ml' },
      { name: 'Gingembre', quantity: 2, unit: 'cm' }
    ],
    instructions: [
      'Faire revenir l\'oignon émincé.',
      'Ajouter les légumes coupés et le gingembre.',
      'Verser le bouillon et cuire 15 min.',
      'Mixer jusqu\'à obtenir une texture lisse.',
      'Assaisonner et servir chaud.'
    ],
    nutrition: {
      calories: 85,
      carbs: 12,
      protein: 5,
      fat: 2,
      fiber: 5
    },
    isPremium: false,
    tags: ['detox', 'low-calorie', 'vegan'],
    createdAt: new Date('2024-02-01')
  },
  {
    id: 'r10',
    title: 'Bowl Poke au Thon',
    description: 'Un poke bowl hawaïen frais avec thon cru, avocat et sauce soja.',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    category: 'lunch',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: 'Thon frais sushi', quantity: 250, unit: 'g' },
      { name: 'Riz à sushi', quantity: 200, unit: 'g' },
      { name: 'Avocat', quantity: 1, unit: 'pièce' },
      { name: 'Edamame', quantity: 100, unit: 'g' },
      { name: 'Concombre', quantity: 1, unit: 'pièce' },
      { name: 'Sauce soja', quantity: 3, unit: 'c. à soupe' },
      { name: 'Huile de sésame', quantity: 1, unit: 'c. à soupe' }
    ],
    instructions: [
      'Cuire le riz et laisser refroidir.',
      'Couper le thon en cubes de 2 cm.',
      'Mariner le thon dans sauce soja et sésame.',
      'Trancher avocat et concombre.',
      'Assembler le bowl avec le riz en base.',
      'Disposer tous les ingrédients et servir.'
    ],
    nutrition: {
      calories: 520,
      carbs: 55,
      protein: 38,
      fat: 18,
    },
    isPremium: true,
    tags: ['japanese', 'omega-3', 'fresh'],
    createdAt: new Date('2024-02-05')
  }
];
