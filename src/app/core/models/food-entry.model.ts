export type MealType = 'breakfast' | 'lunch' | 'snack' | 'dinner';

export interface NutritionInfo {
  calories: number;
  carbs: number; // grams
  protein: number; // grams
  fat: number; // grams
  fiber?: number;
  sugar?: number;
  sodium?: number;
}

export interface Food {
  id: string;
  name: string;
  brand?: string;
  barcode?: string;
  servingSize: number;
  servingUnit: string;
  nutrition: NutritionInfo;
  imageUrl?: string;
  category?: string;
}

export interface FoodEntry {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  mealType: MealType;
  food: Food;
  quantity: number;
  totalCalories: number;
  totalCarbs: number;
  totalProtein: number;
  totalFat: number;
  createdAt: Date;
}

export interface DailyNutrition {
  date: string;
  totalCalories: number;
  totalCarbs: number;
  totalProtein: number;
  totalFat: number;
  entries: FoodEntry[];
}

export interface MealSummary {
  mealType: MealType;
  totalCalories: number;
  entries: FoodEntry[];
}
