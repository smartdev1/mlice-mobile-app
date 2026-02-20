import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
  User, 
  BMIResult, 
  BMRResult, 
  DailyCaloriesResult, 
  MacroTargets,
  NutritionStats,
  WeeklyStats,
  MonthlyStats,
  FoodEntry,
  DailyNutrition
} from '../models';

const STORAGE_KEY = 'mlice_food_entries';

@Injectable({
  providedIn: 'root'
})
export class NutritionService {
  private foodEntriesSubject = new BehaviorSubject<FoodEntry[]>([]);
  foodEntries$ = this.foodEntriesSubject.asObservable();

  constructor() {
    this.loadStoredEntries();
  }

  private loadStoredEntries(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const entries = JSON.parse(stored) as FoodEntry[];
        this.foodEntriesSubject.next(entries);
      } catch {
        this.foodEntriesSubject.next([]);
      }
    }
  }

  private saveEntries(entries: FoodEntry[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    this.foodEntriesSubject.next(entries);
  }

  // BMI Calculation
  calculateBMI(weight: number, height: number): BMIResult {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category: BMIResult['category'];
    if (bmi < 18.5) {
      category = 'underweight';
    } else if (bmi < 25) {
      category = 'normal';
    } else if (bmi < 30) {
      category = 'overweight';
    } else {
      category = 'obese';
    }

    return {
      value: Math.round(bmi * 10) / 10,
      category
    };
  }

  // BMR Calculation (Mifflin-St Jeor Equation)
  calculateBMR(user: User): BMRResult {
    let bmr: number;
    
    if (user.gender === 'male') {
      bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) + 5;
    } else {
      bmr = (10 * user.weight) + (6.25 * user.height) - (5 * user.age) - 161;
    }

    return {
      value: Math.round(bmr),
      formula: 'mifflin'
    };
  }

  // Daily Calories Calculation
  calculateDailyCalories(user: User): DailyCaloriesResult {
    const bmrResult = this.calculateBMR(user);
    const bmr = bmrResult.value;

    // Activity factor
    const activityFactors: Record<User['activityLevel'], number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    const tdee = Math.round(bmr * activityFactors[user.activityLevel]);

    // Adjust for goal
    let targetCalories = tdee;
    if (user.goal === 'lose') {
      targetCalories = Math.round(tdee * 0.85); // -15% for weight loss
    } else if (user.goal === 'gain') {
      targetCalories = Math.round(tdee * 1.1); // +10% for weight gain
    }

    // BMI correction (reduce if BMI > 22)
    const bmi = this.calculateBMI(user.weight, user.height);
    if (bmi.value > 22 && user.goal === 'lose') {
      targetCalories = Math.round(targetCalories * 0.95);
    }

    const macros = this.calculateMacros(targetCalories, user.goal);

    return {
      bmr,
      tdee,
      targetCalories,
      macros
    };
  }

  // Macro Calculation
  calculateMacros(calories: number, goal: User['goal'] = 'maintain'): MacroTargets {
    let carbsPercent: number;
    let proteinPercent: number;
    let fatPercent: number;

    switch (goal) {
      case 'lose':
        carbsPercent = 35;
        proteinPercent = 40;
        fatPercent = 25;
        break;
      case 'gain':
        carbsPercent = 45;
        proteinPercent = 30;
        fatPercent = 25;
        break;
      default: // maintain
        carbsPercent = 45;
        proteinPercent = 25;
        fatPercent = 30;
    }

    return {
      carbs: Math.round((calories * carbsPercent / 100) / 4),
      protein: Math.round((calories * proteinPercent / 100) / 4),
      fat: Math.round((calories * fatPercent / 100) / 9),
      carbsPercent,
      proteinPercent,
      fatPercent
    };
  }

  // Food Entry Management
  addFoodEntry(entry: Omit<FoodEntry, 'id' | 'createdAt'>): Observable<FoodEntry> {
    const newEntry: FoodEntry = {
      ...entry,
      id: this.generateId(),
      createdAt: new Date()
    };

    const entries = [...this.foodEntriesSubject.getValue(), newEntry];
    this.saveEntries(entries);

    return of(newEntry).pipe(delay(300));
  }

  removeFoodEntry(id: string): Observable<void> {
    const entries = this.foodEntriesSubject.getValue().filter(e => e.id !== id);
    this.saveEntries(entries);
    return of(undefined).pipe(delay(200));
  }

  getEntriesByDate(date: string): FoodEntry[] {
    return this.foodEntriesSubject.getValue().filter(e => e.date === date);
  }

  getDailyNutrition(date: string): DailyNutrition {
    const entries = this.getEntriesByDate(date);
    
    return {
      date,
      totalCalories: entries.reduce((sum, e) => sum + e.totalCalories, 0),
      totalCarbs: entries.reduce((sum, e) => sum + e.totalCarbs, 0),
      totalProtein: entries.reduce((sum, e) => sum + e.totalProtein, 0),
      totalFat: entries.reduce((sum, e) => sum + e.totalFat, 0),
      entries
    };
  }

  getDailyCalories(date: string): number {
    return this.getDailyNutrition(date).totalCalories;
  }

  // Statistics
  getWeeklyStats(startDate: Date): WeeklyStats {
    const dailyStats: NutritionStats[] = [];
    const start = new Date(startDate);
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      const nutrition = this.getDailyNutrition(dateStr);
      
      dailyStats.push({
        date: dateStr,
        calories: nutrition.totalCalories,
        carbs: nutrition.totalCarbs,
        protein: nutrition.totalProtein,
        fat: nutrition.totalFat
      });
    }

    const totalCalories = dailyStats.reduce((sum, d) => sum + d.calories, 0);
    const daysWithData = dailyStats.filter(d => d.calories > 0).length || 1;

    return {
      weekStart: start.toISOString().split('T')[0],
      weekEnd: new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      dailyStats,
      averageCalories: Math.round(totalCalories / daysWithData),
      averageCarbs: Math.round(dailyStats.reduce((sum, d) => sum + d.carbs, 0) / daysWithData),
      averageProtein: Math.round(dailyStats.reduce((sum, d) => sum + d.protein, 0) / daysWithData),
      averageFat: Math.round(dailyStats.reduce((sum, d) => sum + d.fat, 0) / daysWithData),
      totalCalories
    };
  }

  getMonthlyStats(month: number, year: number): MonthlyStats {
    const dailyStats: NutritionStats[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = date.toISOString().split('T')[0];
      const nutrition = this.getDailyNutrition(dateStr);
      
      dailyStats.push({
        date: dateStr,
        calories: nutrition.totalCalories,
        carbs: nutrition.totalCarbs,
        protein: nutrition.totalProtein,
        fat: nutrition.totalFat
      });
    }

    const totalCalories = dailyStats.reduce((sum, d) => sum + d.calories, 0);
    const daysWithData = dailyStats.filter(d => d.calories > 0).length || 1;

    return {
      month: new Date(year, month).toLocaleString('fr-FR', { month: 'long' }),
      year,
      dailyStats,
      averageCalories: Math.round(totalCalories / daysWithData),
      totalCalories
    };
  }

  private generateId(): string {
    return 'entry_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  }
}
