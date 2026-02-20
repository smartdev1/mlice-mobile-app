import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { RecipesService, UserService } from '../../core/services';
import { Recipe, RecipeCategory } from '../../core/models';
import { RecipeCardComponent } from '../../shared/components/recipe-card/recipe-card.component';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RecipeCardComponent],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Recettes</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="openSearch()">
            <ion-icon name="search-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- Category Filter -->
      <div class="category-scroll">
        <ion-chip
          [color]="selectedCategory === null ? 'primary' : 'medium'"
          (click)="filterByCategory(null)"
        >
          Toutes
        </ion-chip>
        <ion-chip
          *ngFor="let cat of categories"
          [color]="selectedCategory === cat.value ? 'primary' : 'medium'"
          (click)="filterByCategory(cat.value)"
        >
          {{ cat.label }}
        </ion-chip>
      </div>

      <!-- Recipes Grid -->
      <div class="recipes-grid">
        <app-recipe-card
          *ngFor="let recipe of filteredRecipes"
          [recipe]="recipe"
          (cardClick)="openRecipe($event)"
          (favorite)="toggleFavorite($event)"
        ></app-recipe-card>
      </div>

      <!-- Empty State -->
      <div class="empty-state" *ngIf="filteredRecipes.length === 0">
        <ion-icon name="restaurant-outline"></ion-icon>
        <p>Aucune recette trouvée</p>
      </div>

      <!-- Recipe Detail Modal -->
      <ion-modal [isOpen]="isDetailOpen" (didDismiss)="isDetailOpen = false">
        <ng-template>
          <ion-header>
            <ion-toolbar>
              <ion-buttons slot="start">
                <ion-button (click)="isDetailOpen = false">
                  <ion-icon name="close"></ion-icon>
                </ion-button>
              </ion-buttons>
              <ion-title>{{ selectedRecipe?.title }}</ion-title>
              <ion-buttons slot="end">
                <ion-button (click)="toggleFavorite(selectedRecipe!)">
                  <ion-icon [name]="selectedRecipe?.isFavorite ? 'heart' : 'heart-outline'" color="danger"></ion-icon>
                </ion-button>
              </ion-buttons>
            </ion-toolbar>
          </ion-header>
          <ion-content *ngIf="selectedRecipe">
            <img [src]="selectedRecipe.imageUrl" class="recipe-image" />
            
            <div class="recipe-detail-content">
              <!-- Premium Lock -->
              <div class="premium-lock" *ngIf="selectedRecipe.isPremium && !isPremium">
                <ion-icon name="lock-closed"></ion-icon>
                <h3>Recette Premium</h3>
                <p>Passez à Premium pour débloquer cette recette</p>
                <ion-button routerLink="/premium" (click)="isDetailOpen = false">
                  Passer Premium
                </ion-button>
              </div>

              <!-- Recipe Content -->
              <div *ngIf="!selectedRecipe.isPremium || isPremium">
                <!-- Meta Info -->
                <div class="recipe-meta">
                  <div class="meta-item">
                    <ion-icon name="time-outline"></ion-icon>
                    <span>{{ selectedRecipe.prepTime + selectedRecipe.cookTime }} min</span>
                  </div>
                  <div class="meta-item">
                    <ion-icon name="people-outline"></ion-icon>
                    <span>{{ selectedRecipe.servings }} pers.</span>
                  </div>
                  <div class="meta-item">
                    <ion-icon name="flame-outline"></ion-icon>
                    <span>{{ selectedRecipe.nutrition.calories }} kcal</span>
                  </div>
                </div>

                <!-- Nutrition Info -->
                <ion-card class="nutrition-card">
                  <ion-card-content>
                    <div class="nutrition-grid">
                      <div class="nutrition-item">
                        <span class="value">{{ selectedRecipe.nutrition.carbs }}g</span>
                        <span class="label">Glucides</span>
                      </div>
                      <div class="nutrition-item">
                        <span class="value">{{ selectedRecipe.nutrition.protein }}g</span>
                        <span class="label">Protéines</span>
                      </div>
                      <div class="nutrition-item">
                        <span class="value">{{ selectedRecipe.nutrition.fat }}g</span>
                        <span class="label">Lipides</span>
                      </div>
                    </div>
                  </ion-card-content>
                </ion-card>

                <!-- Description -->
                <div class="section">
                  <p class="description">{{ selectedRecipe.description }}</p>
                </div>

                <!-- Ingredients -->
                <div class="section">
                  <h3>Ingrédients</h3>
                  <ion-list>
                    <ion-item *ngFor="let ing of selectedRecipe.ingredients" lines="none">
                      <ion-checkbox slot="start"></ion-checkbox>
                      <ion-label>{{ ing.quantity }} {{ ing.unit }} {{ ing.name }}</ion-label>
                    </ion-item>
                  </ion-list>
                </div>

                <!-- Instructions -->
                <div class="section">
                  <h3>Préparation</h3>
                  <div class="instructions">
                    <div class="step" *ngFor="let step of selectedRecipe.instructions; let i = index">
                      <div class="step-number">{{ i + 1 }}</div>
                      <p>{{ step }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>

      <!-- Search Modal -->
      <ion-modal [isOpen]="isSearchOpen" (didDismiss)="isSearchOpen = false">
        <ng-template>
          <ion-header>
            <ion-toolbar>
              <ion-searchbar
                [(ngModel)]="searchQuery"
                placeholder="Rechercher une recette..."
                (ionInput)="searchRecipes()"
                (ionCancel)="isSearchOpen = false"
                showCancelButton="always"
              ></ion-searchbar>
            </ion-toolbar>
          </ion-header>
          <ion-content>
            <ion-list>
              <ion-item *ngFor="let recipe of searchResults" button (click)="openRecipeFromSearch(recipe)">
                <ion-thumbnail slot="start">
                  <img [src]="recipe.imageUrl" />
                </ion-thumbnail>
                <ion-label>
                  <h2>{{ recipe.title }}</h2>
                  <p>{{ recipe.nutrition.calories }} kcal - {{ recipe.prepTime + recipe.cookTime }} min</p>
                </ion-label>
                <ion-badge *ngIf="recipe.isPremium" color="warning" slot="end">Premium</ion-badge>
              </ion-item>
            </ion-list>
          </ion-content>
        </ng-template>
      </ion-modal>
    </ion-content>
  `,
  styles: [`
    .category-scroll {
      display: flex;
      overflow-x: auto;
      padding: var(--mlice-spacing-sm) var(--mlice-spacing-md);
      gap: var(--mlice-spacing-sm);
      -webkit-overflow-scrolling: touch;
    }

    .category-scroll::-webkit-scrollbar {
      display: none;
    }

    .category-scroll ion-chip {
      flex-shrink: 0;
    }

    .recipes-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--mlice-spacing-md);
      padding: var(--mlice-spacing-md);
    }

    .empty-state {
      text-align: center;
      padding: var(--mlice-spacing-xxl);
      color: var(--mlice-text-muted);
    }

    .empty-state ion-icon {
      font-size: 64px;
      margin-bottom: var(--mlice-spacing-md);
    }

    .recipe-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }

    .recipe-detail-content {
      padding: var(--mlice-spacing-md);
    }

    .premium-lock {
      text-align: center;
      padding: var(--mlice-spacing-xxl);
      background: var(--mlice-bg-light);
      border-radius: var(--mlice-radius-lg);
      margin: var(--mlice-spacing-md);
    }

    .premium-lock ion-icon {
      font-size: 64px;
      color: var(--ion-color-warning);
    }

    .premium-lock h3 {
      margin: var(--mlice-spacing-md) 0 var(--mlice-spacing-xs);
    }

    .premium-lock p {
      color: var(--mlice-text-muted);
      margin-bottom: var(--mlice-spacing-md);
    }

    .recipe-meta {
      display: flex;
      justify-content: space-around;
      padding: var(--mlice-spacing-md) 0;
      border-bottom: 1px solid var(--mlice-border-color);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-xs);
      color: var(--mlice-text-secondary);
    }

    .meta-item ion-icon {
      color: var(--ion-color-primary);
    }

    .nutrition-card {
      margin: var(--mlice-spacing-md) 0;
    }

    .nutrition-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      text-align: center;
    }

    .nutrition-item .value {
      display: block;
      font-size: var(--mlice-font-size-lg);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
    }

    .nutrition-item .label {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .section {
      margin: var(--mlice-spacing-lg) 0;
    }

    .section h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin-bottom: var(--mlice-spacing-md);
    }

    .description {
      color: var(--mlice-text-secondary);
      line-height: 1.6;
    }

    .section ion-list {
      background: transparent;
    }

    .section ion-item {
      --background: transparent;
      --padding-start: 0;
    }

    .instructions {
      display: flex;
      flex-direction: column;
      gap: var(--mlice-spacing-md);
    }

    .step {
      display: flex;
      gap: var(--mlice-spacing-md);
    }

    .step-number {
      width: 28px;
      height: 28px;
      border-radius: var(--mlice-radius-full);
      background: var(--ion-color-primary);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: var(--mlice-font-weight-semibold);
      flex-shrink: 0;
    }

    .step p {
      margin: 0;
      color: var(--mlice-text-secondary);
      line-height: 1.5;
    }
  `]
})
export class RecipesPage implements OnInit {
  recipes: Recipe[] = [];
  filteredRecipes: Recipe[] = [];
  searchResults: Recipe[] = [];
  selectedRecipe: Recipe | null = null;
  selectedCategory: RecipeCategory | null = null;
  searchQuery = '';
  isDetailOpen = false;
  isSearchOpen = false;
  isPremium = false;

  categories = [
    { value: 'breakfast' as RecipeCategory, label: 'Petit-déj' },
    { value: 'lunch' as RecipeCategory, label: 'Déjeuner' },
    { value: 'dinner' as RecipeCategory, label: 'Dîner' },
    { value: 'snack' as RecipeCategory, label: 'Snack' }
  ];

  constructor(
    private recipesService: RecipesService,
    private userService: UserService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.loadRecipes();
    this.isPremium = this.userService.isPremium();
  }

  loadRecipes(): void {
    this.recipesService.getRecipes().subscribe(recipes => {
      this.recipes = recipes;
      this.filteredRecipes = recipes;
    });
  }

  filterByCategory(category: RecipeCategory | null): void {
    this.selectedCategory = category;
    if (category === null) {
      this.filteredRecipes = this.recipes;
    } else {
      this.filteredRecipes = this.recipes.filter(r => r.category === category);
    }
  }

  openRecipe(recipe: Recipe): void {
    this.selectedRecipe = recipe;
    this.isDetailOpen = true;
  }

  openRecipeFromSearch(recipe: Recipe): void {
    this.isSearchOpen = false;
    this.openRecipe(recipe);
  }

  async toggleFavorite(recipe: Recipe): Promise<void> {
    this.recipesService.toggleFavorite(recipe.id).subscribe(async (isFavorite) => {
      recipe.isFavorite = isFavorite;
      const toast = await this.toastCtrl.create({
        message: isFavorite ? 'Ajouté aux favoris' : 'Retiré des favoris',
        duration: 1500,
        position: 'bottom'
      });
      toast.present();
    });
  }

  openSearch(): void {
    this.searchQuery = '';
    this.searchResults = [];
    this.isSearchOpen = true;
  }

  searchRecipes(): void {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      return;
    }
    this.recipesService.searchRecipes(this.searchQuery).subscribe(results => {
      this.searchResults = results;
    });
  }
}
