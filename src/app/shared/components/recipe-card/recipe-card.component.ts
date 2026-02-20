import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Recipe } from '../../../core/models';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-card class="recipe-card" button (click)="onCardClick()">
      <div class="card-image-container">
        <img [src]="recipe.imageUrl" [alt]="recipe.title" loading="lazy" />
        <ion-badge *ngIf="recipe.isPremium" class="premium-badge">
          <ion-icon name="star"></ion-icon> Premium
        </ion-badge>
        <button class="favorite-btn" (click)="onFavoriteClick($event)" [class.active]="recipe.isFavorite">
          <ion-icon [name]="recipe.isFavorite ? 'heart' : 'heart-outline'"></ion-icon>
        </button>
      </div>
      <ion-card-content>
        <h3 class="recipe-title">{{ recipe.title }}</h3>
        <div class="recipe-meta">
          <span class="meta-item">
            <ion-icon name="time-outline"></ion-icon>
            {{ recipe.prepTime + recipe.cookTime }} min
          </span>
          <span class="meta-item calories">
            <ion-icon name="flame-outline"></ion-icon>
            {{ recipe.nutrition.calories }} kcal
          </span>
        </div>
        <div class="recipe-difficulty" [attr.data-difficulty]="recipe.difficulty">
          {{ getDifficultyLabel() }}
        </div>
      </ion-card-content>
    </ion-card>
  `,
  styles: [`
    .recipe-card {
      margin: 0;
      border-radius: var(--mlice-radius-lg);
      box-shadow: var(--mlice-shadow-card);
      overflow: hidden;
      height: 100%;
    }

    .card-image-container {
      position: relative;
      height: 140px;
      overflow: hidden;
    }

    .card-image-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .recipe-card:hover img {
      transform: scale(1.05);
    }

    .premium-badge {
      position: absolute;
      top: var(--mlice-spacing-sm);
      left: var(--mlice-spacing-sm);
      --background: var(--mlice-gradient-premium);
      --color: white;
      font-size: 10px;
      padding: 4px 8px;
      border-radius: var(--mlice-radius-sm);
    }

    .premium-badge ion-icon {
      font-size: 10px;
      margin-right: 2px;
    }

    .favorite-btn {
      position: absolute;
      top: var(--mlice-spacing-sm);
      right: var(--mlice-spacing-sm);
      width: 32px;
      height: 32px;
      border-radius: var(--mlice-radius-full);
      background: rgba(255, 255, 255, 0.9);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .favorite-btn ion-icon {
      font-size: 18px;
      color: var(--mlice-text-muted);
    }

    .favorite-btn.active ion-icon {
      color: var(--ion-color-danger);
    }

    .favorite-btn:active {
      transform: scale(0.9);
    }

    ion-card-content {
      padding: var(--mlice-spacing-sm);
    }

    .recipe-title {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-primary);
      margin: 0 0 var(--mlice-spacing-sm);
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .recipe-meta {
      display: flex;
      gap: var(--mlice-spacing-md);
      margin-bottom: var(--mlice-spacing-sm);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .meta-item ion-icon {
      font-size: 14px;
    }

    .meta-item.calories {
      color: var(--ion-color-primary);
    }

    .recipe-difficulty {
      display: inline-block;
      font-size: var(--mlice-font-size-xs);
      font-weight: var(--mlice-font-weight-medium);
      padding: 2px 8px;
      border-radius: var(--mlice-radius-sm);
      background: rgba(142, 68, 173, 0.1);
      color: var(--ion-color-primary);
    }

    .recipe-difficulty[data-difficulty="easy"] {
      background: rgba(39, 174, 96, 0.1);
      color: var(--ion-color-success);
    }

    .recipe-difficulty[data-difficulty="hard"] {
      background: rgba(231, 76, 60, 0.1);
      color: var(--ion-color-danger);
    }
  `]
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;
  @Output() favorite = new EventEmitter<Recipe>();
  @Output() cardClick = new EventEmitter<Recipe>();

  onFavoriteClick(event: Event): void {
    event.stopPropagation();
    this.favorite.emit(this.recipe);
  }

  onCardClick(): void {
    this.cardClick.emit(this.recipe);
  }

  getDifficultyLabel(): string {
    const labels: Record<string, string> = {
      'easy': 'Facile',
      'medium': 'Moyen',
      'hard': 'Difficile'
    };
    return labels[this.recipe.difficulty] || this.recipe.difficulty;
  }
}
