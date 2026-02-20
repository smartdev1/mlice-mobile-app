import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Recipe, RecipeFilter } from '../models';
import { MOCK_RECIPES } from '../../mock-data';

const FAVORITES_KEY = 'mlice_favorite_recipes';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {
  private recipesSubject = new BehaviorSubject<Recipe[]>([]);
  private favoritesSubject = new BehaviorSubject<string[]>([]);

  recipes$ = this.recipesSubject.asObservable();
  favorites$ = this.favoritesSubject.asObservable();

  constructor() {
    this.loadRecipes();
    this.loadFavorites();
  }

  private loadRecipes(): void {
    const recipesWithFavorites = MOCK_RECIPES.map(recipe => ({
      ...recipe,
      isFavorite: this.favoritesSubject.getValue().includes(recipe.id)
    }));
    this.recipesSubject.next(recipesWithFavorites);
  }

  private loadFavorites(): void {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      try {
        const favorites = JSON.parse(stored) as string[];
        this.favoritesSubject.next(favorites);
      } catch {
        this.favoritesSubject.next([]);
      }
    }
  }

  private saveFavorites(favorites: string[]): void {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
    this.updateRecipesFavoriteStatus();
  }

  private updateRecipesFavoriteStatus(): void {
    const favorites = this.favoritesSubject.getValue();
    const recipes = this.recipesSubject.getValue().map(recipe => ({
      ...recipe,
      isFavorite: favorites.includes(recipe.id)
    }));
    this.recipesSubject.next(recipes);
  }

  getRecipes(filter?: RecipeFilter): Observable<Recipe[]> {
    return of(this.recipesSubject.getValue()).pipe(
      delay(300),
      map(recipes => {
        let filtered = [...recipes];

        if (filter) {
          if (filter.category) {
            filtered = filtered.filter(r => r.category === filter.category);
          }
          if (filter.difficulty) {
            filtered = filtered.filter(r => r.difficulty === filter.difficulty);
          }
          if (filter.maxCalories) {
            filtered = filtered.filter(r => r.nutrition.calories <= filter.maxCalories!);
          }
          if (filter.isPremium !== undefined) {
            filtered = filtered.filter(r => r.isPremium === filter.isPremium);
          }
          if (filter.searchQuery) {
            const query = filter.searchQuery.toLowerCase();
            filtered = filtered.filter(r => 
              r.title.toLowerCase().includes(query) ||
              r.description.toLowerCase().includes(query) ||
              r.tags?.some(tag => tag.toLowerCase().includes(query))
            );
          }
        }

        return filtered;
      })
    );
  }

  getRecipe(id: string): Observable<Recipe | undefined> {
    return of(this.recipesSubject.getValue().find(r => r.id === id)).pipe(
      delay(200)
    );
  }

  getRecipesByCategory(category: Recipe['category']): Observable<Recipe[]> {
    return this.getRecipes({ category });
  }

  getFreeRecipes(): Observable<Recipe[]> {
    return this.getRecipes({ isPremium: false });
  }

  getPremiumRecipes(): Observable<Recipe[]> {
    return this.getRecipes({ isPremium: true });
  }

  getFavoriteRecipes(): Observable<Recipe[]> {
    return of(this.recipesSubject.getValue().filter(r => r.isFavorite)).pipe(
      delay(200)
    );
  }

  toggleFavorite(recipeId: string): Observable<boolean> {
    const favorites = [...this.favoritesSubject.getValue()];
    const index = favorites.indexOf(recipeId);
    
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(recipeId);
    }
    
    this.saveFavorites(favorites);
    return of(index === -1).pipe(delay(200));
  }

  isFavorite(recipeId: string): boolean {
    return this.favoritesSubject.getValue().includes(recipeId);
  }

  searchRecipes(query: string): Observable<Recipe[]> {
    return this.getRecipes({ searchQuery: query });
  }
}
