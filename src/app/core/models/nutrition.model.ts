import { User } from './user.model';

export interface BMIResult {
  value: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
}

export interface BMRResult {
  value: number;
  formula: 'mifflin' | 'harris';
}

export interface MacroTargets {
  carbs: number; // grams
  protein: number; // grams
  fat: number; // grams
  carbsPercent: number;
  proteinPercent: number;
  fatPercent: number;
}

export interface DailyCaloriesResult {
  bmr: number;
  tdee: number; // Total Daily Energy Expenditure
  targetCalories: number;
  macros: MacroTargets;
}

export interface NutritionStats {
  date: string;
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
}

export interface WeeklyStats {
  weekStart: string;
  weekEnd: string;
  dailyStats: NutritionStats[];
  averageCalories: number;
  averageCarbs: number;
  averageProtein: number;
  averageFat: number;
  totalCalories: number;
}

export interface MonthlyStats {
  month: string;
  year: number;
  dailyStats: NutritionStats[];
  averageCalories: number;
  totalCalories: number;
}

export interface FastingSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  targetDuration: number; // hours
  actualDuration?: number; // minutes
  status: 'active' | 'completed' | 'cancelled';
  type: '16:8' | '18:6' | '20:4' | 'custom';
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
  checked: boolean;
  category?: string;
  createdAt: Date;
}
