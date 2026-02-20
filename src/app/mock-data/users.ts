import { User } from '../core/models';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'demo@mlice.com',
    name: 'Marie Dupont',
    age: 28,
    gender: 'female',
    height: 165,
    weight: 62,
    activityLevel: 'moderate',
    goal: 'lose',
    targetCalories: 1600,
    isPremium: false,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '2',
    email: 'premium@mlice.com',
    name: 'Jean Martin',
    age: 35,
    gender: 'male',
    height: 178,
    weight: 82,
    activityLevel: 'active',
    goal: 'maintain',
    targetCalories: 2400,
    isPremium: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-02-10')
  }
];

export const DEFAULT_USER: User = {
  id: '0',
  email: '',
  name: '',
  age: 25,
  gender: 'female',
  height: 165,
  weight: 60,
  activityLevel: 'moderate',
  goal: 'maintain',
  isPremium: false,
  createdAt: new Date(),
  updatedAt: new Date()
};
