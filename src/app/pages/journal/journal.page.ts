import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController, AlertController, ToastController } from '@ionic/angular';
import { NutritionService, BarcodeService, AuthService } from '../../core/services';
import { FoodEntry, MealType, Food, DailyNutrition, User, DailyCaloriesResult } from '../../core/models';
import { FoodCardComponent } from '../../shared/components/food-card/food-card.component';
import { MOCK_FOODS } from '../../mock-data';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, FoodCardComponent],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Journal</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="openDatePicker()">
            <ion-icon name="calendar-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- Date Selector -->
      <div class="date-selector">
        <ion-button fill="clear" (click)="previousDay()">
          <ion-icon name="chevron-back"></ion-icon>
        </ion-button>
        <span class="selected-date">{{ selectedDate | date:'EEEE d MMM':'':'fr-FR' }}</span>
        <ion-button fill="clear" (click)="nextDay()" [disabled]="isToday()">
          <ion-icon name="chevron-forward"></ion-icon>
        </ion-button>
      </div>

      <!-- Calories Summary -->
      <div class="calories-summary">
        <div class="summary-item consumed">
          <span class="value">{{ dailyNutrition.totalCalories }}</span>
          <span class="label">Consommé</span>
        </div>
        <div class="summary-divider">
          <div class="progress-ring">
            <span>{{ getProgressPercent() }}%</span>
          </div>
        </div>
        <div class="summary-item remaining">
          <span class="value" [class.over]="getRemaining() < 0">{{ Math.abs(getRemaining()) }}</span>
          <span class="label">{{ getRemaining() >= 0 ? 'Restant' : 'Dépassé' }}</span>
        </div>
      </div>

      <!-- Meal Segments -->
      <ion-segment [(ngModel)]="selectedMeal" mode="ios">
        <ion-segment-button value="breakfast">
          <ion-label>Petit-déj</ion-label>
        </ion-segment-button>
        <ion-segment-button value="lunch">
          <ion-label>Déjeuner</ion-label>
        </ion-segment-button>
        <ion-segment-button value="snack">
          <ion-label>Collation</ion-label>
        </ion-segment-button>
        <ion-segment-button value="dinner">
          <ion-label>Dîner</ion-label>
        </ion-segment-button>
      </ion-segment>

      <!-- Meal Content -->
      <div class="meal-content">
        <div class="meal-header">
          <h3>{{ getMealLabel(selectedMeal) }}</h3>
          <span class="meal-calories">{{ getMealCalories(selectedMeal) }} kcal</span>
        </div>

        <div class="entries-list" *ngIf="getMealEntries(selectedMeal).length > 0">
          <app-food-card
            *ngFor="let entry of getMealEntries(selectedMeal)"
            [entry]="entry"
            (delete)="deleteEntry($event)"
          ></app-food-card>
        </div>

        <div class="empty-state" *ngIf="getMealEntries(selectedMeal).length === 0">
          <ion-icon name="restaurant-outline"></ion-icon>
          <p>Aucun aliment ajouté</p>
          <ion-button fill="outline" size="small" (click)="openAddFood()">
            Ajouter un aliment
          </ion-button>
        </div>
      </div>

      <!-- Add Food FAB -->
      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button (click)="openAddFood()">
          <ion-icon name="add"></ion-icon>
        </ion-fab-button>
      </ion-fab>

      <!-- Add Food Modal -->
      <ion-modal [isOpen]="isAddFoodOpen" (didDismiss)="isAddFoodOpen = false">
        <ng-template>
          <ion-header>
            <ion-toolbar>
              <ion-buttons slot="start">
                <ion-button (click)="isAddFoodOpen = false">Annuler</ion-button>
              </ion-buttons>
              <ion-title>Ajouter un aliment</ion-title>
            </ion-toolbar>
            <ion-toolbar>
              <ion-searchbar
                [(ngModel)]="searchQuery"
                placeholder="Rechercher un aliment..."
                (ionInput)="searchFoods()"
              ></ion-searchbar>
            </ion-toolbar>
          </ion-header>
          <ion-content>
            <ion-list>
              <ion-item *ngFor="let food of filteredFoods" button (click)="selectFood(food)">
                <ion-label>
                  <h2>{{ food.name }}</h2>
                  <p>{{ food.servingSize }}{{ food.servingUnit }} - {{ food.nutrition.calories }} kcal</p>
                </ion-label>
                <ion-note slot="end">
                  <ion-icon name="add-circle" color="primary"></ion-icon>
                </ion-note>
              </ion-item>
            </ion-list>

            <div class="scan-section">
              <ion-button expand="block" fill="outline" (click)="scanBarcode()">
                <ion-icon name="barcode-outline" slot="start"></ion-icon>
                Scanner un code-barres
              </ion-button>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>

      <!-- Quantity Modal -->
      <ion-modal [isOpen]="isQuantityOpen" (didDismiss)="isQuantityOpen = false">
        <ng-template>
          <ion-header>
            <ion-toolbar>
              <ion-buttons slot="start">
                <ion-button (click)="isQuantityOpen = false">Annuler</ion-button>
              </ion-buttons>
              <ion-title>Quantité</ion-title>
              <ion-buttons slot="end">
                <ion-button (click)="addFoodEntry()" [strong]="true">Ajouter</ion-button>
              </ion-buttons>
            </ion-toolbar>
          </ion-header>
          <ion-content class="ion-padding" *ngIf="selectedFood">
            <div class="selected-food-info">
              <h2>{{ selectedFood.name }}</h2>
              <p>{{ selectedFood.servingSize }}{{ selectedFood.servingUnit }} = {{ selectedFood.nutrition.calories }} kcal</p>
            </div>

            <ion-item>
              <ion-label position="stacked">Quantité (portions)</ion-label>
              <ion-input
                type="number"
                [(ngModel)]="quantity"
                min="0.5"
                step="0.5"
              ></ion-input>
            </ion-item>

            <div class="nutrition-preview">
              <h3>Valeurs nutritionnelles</h3>
              <div class="preview-grid">
                <div class="preview-item">
                  <span class="value">{{ Math.round(selectedFood.nutrition.calories * quantity) }}</span>
                  <span class="label">kcal</span>
                </div>
                <div class="preview-item">
                  <span class="value">{{ Math.round(selectedFood.nutrition.carbs * quantity) }}g</span>
                  <span class="label">Glucides</span>
                </div>
                <div class="preview-item">
                  <span class="value">{{ Math.round(selectedFood.nutrition.protein * quantity) }}g</span>
                  <span class="label">Protéines</span>
                </div>
                <div class="preview-item">
                  <span class="value">{{ Math.round(selectedFood.nutrition.fat * quantity) }}g</span>
                  <span class="label">Lipides</span>
                </div>
              </div>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>
    </ion-content>
  `,
  styles: [`
    .date-selector {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--mlice-spacing-sm);
      background: var(--mlice-bg-card);
      margin: var(--mlice-spacing-md);
      border-radius: var(--mlice-radius-md);
    }

    .selected-date {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-primary);
      text-transform: capitalize;
      min-width: 180px;
      text-align: center;
    }

    .calories-summary {
      display: flex;
      align-items: center;
      justify-content: space-around;
      padding: var(--mlice-spacing-md);
      background: var(--mlice-bg-card);
      margin: 0 var(--mlice-spacing-md) var(--mlice-spacing-md);
      border-radius: var(--mlice-radius-lg);
      box-shadow: var(--mlice-shadow-card);
    }

    .summary-item {
      text-align: center;
    }

    .summary-item .value {
      display: block;
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--mlice-text-primary);
    }

    .summary-item .value.over {
      color: var(--ion-color-danger);
    }

    .summary-item .label {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .summary-divider {
      padding: 0 var(--mlice-spacing-md);
    }

    .progress-ring {
      width: 60px;
      height: 60px;
      border-radius: var(--mlice-radius-full);
      background: var(--mlice-gradient-primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .progress-ring span {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-bold);
      color: white;
    }

    ion-segment {
      margin: 0 var(--mlice-spacing-md);
    }

    .meal-content {
      padding: var(--mlice-spacing-md);
    }

    .meal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--mlice-spacing-md);
    }

    .meal-header h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0;
    }

    .meal-calories {
      font-size: var(--mlice-font-size-body);
      color: var(--ion-color-primary);
      font-weight: var(--mlice-font-weight-medium);
    }

    .empty-state {
      text-align: center;
      padding: var(--mlice-spacing-xxl) var(--mlice-spacing-md);
      color: var(--mlice-text-muted);
    }

    .empty-state ion-icon {
      font-size: 64px;
      margin-bottom: var(--mlice-spacing-md);
      opacity: 0.5;
    }

    .empty-state p {
      margin-bottom: var(--mlice-spacing-md);
    }

    .scan-section {
      padding: var(--mlice-spacing-lg);
    }

    .selected-food-info {
      text-align: center;
      padding: var(--mlice-spacing-lg);
      background: var(--mlice-bg-light);
      border-radius: var(--mlice-radius-lg);
      margin-bottom: var(--mlice-spacing-lg);
    }

    .selected-food-info h2 {
      margin: 0 0 var(--mlice-spacing-xs);
      color: var(--mlice-text-primary);
    }

    .selected-food-info p {
      margin: 0;
      color: var(--mlice-text-muted);
    }

    .nutrition-preview {
      margin-top: var(--mlice-spacing-lg);
      padding: var(--mlice-spacing-md);
      background: var(--mlice-bg-light);
      border-radius: var(--mlice-radius-md);
    }

    .nutrition-preview h3 {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 var(--mlice-spacing-md);
      text-align: center;
    }

    .preview-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--mlice-spacing-sm);
      text-align: center;
    }

    .preview-item .value {
      display: block;
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
    }

    .preview-item .label {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
    }
  `]
})
export class JournalPage implements OnInit {
  selectedDate = new Date();
  selectedMeal: MealType = 'breakfast';
  dailyNutrition: DailyNutrition = {
    date: '',
    totalCalories: 0,
    totalCarbs: 0,
    totalProtein: 0,
    totalFat: 0,
    entries: []
  };
  targetCalories = 2000;

  isAddFoodOpen = false;
  isQuantityOpen = false;
  searchQuery = '';
  filteredFoods: Food[] = [];
  selectedFood: Food | null = null;
  quantity = 1;

  Math = Math;

  constructor(
    private nutritionService: NutritionService,
    private barcodeService: BarcodeService,
    private authService: AuthService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.filteredFoods = [...MOCK_FOODS];
    
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        const result = this.nutritionService.calculateDailyCalories(user);
        this.targetCalories = result.targetCalories;
      }
    });
  }

  loadData(): void {
    const dateStr = this.selectedDate.toISOString().split('T')[0];
    this.dailyNutrition = this.nutritionService.getDailyNutrition(dateStr);
  }

  previousDay(): void {
    this.selectedDate = new Date(this.selectedDate.getTime() - 86400000);
    this.loadData();
  }

  nextDay(): void {
    if (!this.isToday()) {
      this.selectedDate = new Date(this.selectedDate.getTime() + 86400000);
      this.loadData();
    }
  }

  isToday(): boolean {
    const today = new Date();
    return this.selectedDate.toDateString() === today.toDateString();
  }

  async openDatePicker(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Sélectionner une date',
      inputs: [
        {
          name: 'date',
          type: 'date',
          value: this.selectedDate.toISOString().split('T')[0],
          max: new Date().toISOString().split('T')[0]
        }
      ],
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'OK',
          handler: (data) => {
            if (data.date) {
              this.selectedDate = new Date(data.date);
              this.loadData();
            }
          }
        }
      ]
    });
    await alert.present();
  }

  getProgressPercent(): number {
    return Math.min(Math.round((this.dailyNutrition.totalCalories / this.targetCalories) * 100), 100);
  }

  getRemaining(): number {
    return this.targetCalories - this.dailyNutrition.totalCalories;
  }

  getMealLabel(meal: MealType): string {
    const labels: Record<MealType, string> = {
      breakfast: 'Petit-déjeuner',
      lunch: 'Déjeuner',
      snack: 'Collation',
      dinner: 'Dîner'
    };
    return labels[meal];
  }

  getMealEntries(meal: MealType): FoodEntry[] {
    return this.dailyNutrition.entries.filter(e => e.mealType === meal);
  }

  getMealCalories(meal: MealType): number {
    return this.getMealEntries(meal).reduce((sum, e) => sum + e.totalCalories, 0);
  }

  openAddFood(): void {
    this.searchQuery = '';
    this.filteredFoods = [...MOCK_FOODS];
    this.isAddFoodOpen = true;
  }

  searchFoods(): void {
    if (!this.searchQuery.trim()) {
      this.filteredFoods = [...MOCK_FOODS];
      return;
    }
    
    this.barcodeService.searchFoods(this.searchQuery).subscribe(foods => {
      this.filteredFoods = foods;
    });
  }

  selectFood(food: Food): void {
    this.selectedFood = food;
    this.quantity = 1;
    this.isAddFoodOpen = false;
    this.isQuantityOpen = true;
  }

  async scanBarcode(): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: 'Scan du code-barres...',
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();

    this.barcodeService.scanBarcode().subscribe({
      next: (barcode) => {
        this.barcodeService.getProductByBarcode(barcode).subscribe({
          next: (food) => {
            this.selectFood(food);
          },
          error: async () => {
            const errorToast = await this.toastCtrl.create({
              message: 'Produit non trouvé',
              duration: 2000,
              color: 'warning'
            });
            errorToast.present();
          }
        });
      }
    });
  }

  addFoodEntry(): void {
    if (!this.selectedFood) return;

    const entry: Omit<FoodEntry, 'id' | 'createdAt'> = {
      date: this.selectedDate.toISOString().split('T')[0],
      mealType: this.selectedMeal,
      food: this.selectedFood,
      quantity: this.quantity,
      totalCalories: Math.round(this.selectedFood.nutrition.calories * this.quantity),
      totalCarbs: Math.round(this.selectedFood.nutrition.carbs * this.quantity),
      totalProtein: Math.round(this.selectedFood.nutrition.protein * this.quantity),
      totalFat: Math.round(this.selectedFood.nutrition.fat * this.quantity)
    };

    this.nutritionService.addFoodEntry(entry).subscribe(async () => {
      this.isQuantityOpen = false;
      this.loadData();
      
      const toast = await this.toastCtrl.create({
        message: 'Aliment ajouté',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      toast.present();
    });
  }

  async deleteEntry(entry: FoodEntry): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Supprimer',
      message: `Supprimer ${entry.food.name} ?`,
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Supprimer',
          role: 'destructive',
          handler: () => {
            this.nutritionService.removeFoodEntry(entry.id).subscribe(() => {
              this.loadData();
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
