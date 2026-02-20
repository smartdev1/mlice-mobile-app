import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FoodEntry } from '../../../core/models';

@Component({
  selector: 'app-food-card',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-item-sliding>
      <ion-item class="food-card" lines="none" button (click)="onCardClick()">
        <div class="food-icon" slot="start">
          <ion-icon [name]="getIcon()"></ion-icon>
        </div>
        <ion-label>
          <h3>{{ entry.food.name }}</h3>
          <p>{{ entry.quantity }} x {{ entry.food.servingSize }}{{ entry.food.servingUnit }}</p>
        </ion-label>
        <div class="food-calories" slot="end">
          <span class="calories-value">{{ entry.totalCalories }}</span>
          <span class="calories-unit">kcal</span>
        </div>
      </ion-item>

      <ion-item-options side="end">
        <ion-item-option color="danger" (click)="onDelete()">
          <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
        </ion-item-option>
      </ion-item-options>
    </ion-item-sliding>
  `,
  styles: [`
    .food-card {
      --background: var(--mlice-bg-card);
      --border-radius: var(--mlice-radius-md);
      --padding-start: var(--mlice-spacing-sm);
      --padding-end: var(--mlice-spacing-sm);
      --min-height: 64px;
      margin-bottom: var(--mlice-spacing-sm);
      box-shadow: var(--mlice-shadow-sm);
    }

    .food-icon {
      width: 44px;
      height: 44px;
      background: rgba(142, 68, 173, 0.1);
      border-radius: var(--mlice-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .food-icon ion-icon {
      font-size: 22px;
      color: var(--ion-color-primary);
    }

    ion-label h3 {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-medium);
      color: var(--mlice-text-primary);
      margin: 0 0 4px;
    }

    ion-label p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: 0;
    }

    .food-calories {
      text-align: right;
    }

    .calories-value {
      display: block;
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--ion-color-primary);
    }

    .calories-unit {
      display: block;
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
    }
  `]
})
export class FoodCardComponent {
  @Input() entry!: FoodEntry;
  @Output() delete = new EventEmitter<FoodEntry>();
  @Output() cardClick = new EventEmitter<FoodEntry>();

  onDelete(): void {
    this.delete.emit(this.entry);
  }

  onCardClick(): void {
    this.cardClick.emit(this.entry);
  }

  getIcon(): string {
    const category = this.entry.food.category;
    const iconMap: Record<string, string> = {
      'cereals': 'nutrition-outline',
      'dairy': 'water-outline',
      'fruits': 'nutrition-outline',
      'vegetables': 'leaf-outline',
      'protein': 'fitness-outline',
      'grains': 'grid-outline',
      'nuts': 'ellipse-outline',
      'snacks': 'fast-food-outline',
      'drinks': 'cafe-outline',
      'bread': 'restaurant-outline'
    };
    return iconMap[category || ''] || 'restaurant-outline';
  }
}
