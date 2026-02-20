import { Challenge } from '../core/models';

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'Défi 7 Jours Sans Sucre',
    description: 'Éliminez les sucres ajoutés pendant une semaine pour retrouver énergie et clarté mentale.',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    category: 'nutrition',
    duration: 7,
    difficulty: 'medium',
    goals: [
      'Éviter tous les sucres ajoutés',
      'Remplacer par des fruits frais',
      'Lire les étiquettes alimentaires',
      'Boire 2L d\'eau par jour'
    ],
    rewards: 'Badge "Sugar Free" + 100 points',
    isPremium: false,
    participants: 1250
  },
  {
    id: 'c2',
    title: 'Hydratation Optimale',
    description: 'Buvez 2 litres d\'eau par jour pendant 14 jours pour améliorer votre santé.',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    category: 'wellness',
    duration: 14,
    difficulty: 'easy',
    goals: [
      'Boire 8 verres d\'eau par jour',
      'Commencer la journée avec un verre d\'eau',
      'Éviter les boissons sucrées',
      'Tracker votre consommation'
    ],
    rewards: 'Badge "Hydraté" + 150 points',
    isPremium: false,
    participants: 2340
  },
  {
    id: 'c3',
    title: 'Jeûne Intermittent 16:8',
    description: 'Initiez-vous au jeûne intermittent avec le protocole 16:8 pendant 21 jours.',
    imageUrl: 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?w=400',
    category: 'fasting',
    duration: 21,
    difficulty: 'hard',
    goals: [
      'Jeûner 16 heures par jour',
      'Manger dans une fenêtre de 8 heures',
      'Maintenir une alimentation équilibrée',
      'Éviter les collations nocturnes'
    ],
    rewards: 'Badge "Maître du Jeûne" + 300 points',
    isPremium: true,
    participants: 890
  },
  {
    id: 'c4',
    title: 'Detox 5 Jours',
    description: 'Une cure détox de 5 jours avec des repas légers et purifiants.',
    imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400',
    category: 'nutrition',
    duration: 5,
    difficulty: 'medium',
    goals: [
      'Manger uniquement des aliments naturels',
      'Boire des jus verts',
      'Éviter alcool et café',
      'Dormir 8 heures minimum'
    ],
    rewards: 'Badge "Détoxifié" + 80 points',
    isPremium: false,
    participants: 1560
  },
  {
    id: 'c5',
    title: 'Protéines Chaque Jour',
    description: 'Atteignez vos objectifs protéiques quotidiens pendant 30 jours.',
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400',
    category: 'nutrition',
    duration: 30,
    difficulty: 'medium',
    goals: [
      'Consommer 1.6g de protéines/kg',
      'Inclure des protéines à chaque repas',
      'Varier les sources de protéines',
      'Tracker vos macros'
    ],
    rewards: 'Badge "Musclé" + 400 points',
    isPremium: true,
    participants: 720
  },
  {
    id: 'c6',
    title: 'Légumes Arc-en-Ciel',
    description: 'Mangez des légumes de toutes les couleurs chaque jour pendant 14 jours.',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400',
    category: 'nutrition',
    duration: 14,
    difficulty: 'easy',
    goals: [
      'Manger 5 portions de légumes par jour',
      'Inclure au moins 3 couleurs différentes',
      'Essayer un nouveau légume par semaine',
      'Cuisiner plus de légumes maison'
    ],
    rewards: 'Badge "Végétarien" + 200 points',
    isPremium: false,
    participants: 1890
  },
  {
    id: 'c7',
    title: 'Meal Prep Master',
    description: 'Apprenez à préparer vos repas à l\'avance pendant 4 semaines.',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    category: 'nutrition',
    duration: 28,
    difficulty: 'medium',
    goals: [
      'Préparer 5 repas chaque dimanche',
      'Planifier vos menus à l\'avance',
      'Réduire le gaspillage alimentaire',
      'Économiser temps et argent'
    ],
    rewards: 'Badge "Chef Organisé" + 350 points',
    isPremium: true,
    participants: 650
  },
  {
    id: 'c8',
    title: 'Sommeil Réparateur',
    description: 'Améliorez votre qualité de sommeil pendant 21 jours.',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400',
    category: 'wellness',
    duration: 21,
    difficulty: 'easy',
    goals: [
      'Dormir 7-8 heures par nuit',
      'Se coucher à heure fixe',
      'Éviter les écrans 1h avant le coucher',
      'Créer une routine du soir'
    ],
    rewards: 'Badge "Bien Reposé" + 250 points',
    isPremium: false,
    participants: 2100
  }
];
