import { NutritionInfo } from './food-entry.model';

export type RecipeCategory = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'dessert' | 'drink';
export type RecipeDifficulty = 'easy' | 'medium' | 'hard';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: RecipeCategory;
  difficulty: RecipeDifficulty;
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition: NutritionInfo;
  isPremium: boolean;
  isFavorite?: boolean;
  tags?: string[];
  createdAt: Date;
}

export interface RecipeFilter {
  category?: RecipeCategory;
  difficulty?: RecipeDifficulty;
  maxCalories?: number;
  isPremium?: boolean;
  searchQuery?: string;
}
