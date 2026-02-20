import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthService, UserService, NutritionService } from '../../core/services';
import { User, DailyCaloriesResult, DailyNutrition } from '../../core/models';
import { CalorieProgressComponent } from '../../shared/components/calorie-progress/calorie-progress.component';
import { MacroProgressComponent } from '../../shared/components/macro-progress/macro-progress.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterLink,
    CalorieProgressComponent,
    MacroProgressComponent
  ],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>
          <span class="greeting">Bonjour, {{ getUserFirstName() }}</span>
        </ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/tabs/profile">
            <ion-icon name="person-circle-outline" size="large"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="home-container animate-fade-in">
        <!-- Date Display -->
        <div class="date-display">
          <ion-icon name="calendar-outline"></ion-icon>
          <span>{{ today | date:'EEEE d MMMM':'':'fr-FR' }}</span>
        </div>

        <!-- Main Calorie Card -->
        <ion-card class="calorie-card">
          <ion-card-content>
            <app-calorie-progress
              [consumed]="dailyNutrition.totalCalories"
              [target]="calorieResult?.targetCalories || 2000"
            ></app-calorie-progress>
          </ion-card-content>
        </ion-card>

        <!-- Macros Card -->
        <ion-card class="macros-card">
          <ion-card-header>
            <ion-card-title>Macronutriments</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <app-macro-progress
              [carbs]="{ current: dailyNutrition.totalCarbs, target: calorieResult?.macros?.carbs || 250 }"
              [protein]="{ current: dailyNutrition.totalProtein, target: calorieResult?.macros?.protein || 100 }"
              [fat]="{ current: dailyNutrition.totalFat, target: calorieResult?.macros?.fat || 65 }"
            ></app-macro-progress>
          </ion-card-content>
        </ion-card>

        <!-- Quick Actions -->
        <div class="section-header">
          <h2>Actions rapides</h2>
        </div>
        
        <div class="quick-actions">
          <ion-card class="action-card" button routerLink="/tabs/journal">
            <div class="action-icon add-meal">
              <ion-icon name="add-circle"></ion-icon>
            </div>
            <span>Ajouter repas</span>
          </ion-card>

          <ion-card class="action-card" button routerLink="/tabs/recipes">
            <div class="action-icon recipes">
              <ion-icon name="restaurant"></ion-icon>
            </div>
            <span>Recettes</span>
          </ion-card>

          <ion-card class="action-card" button routerLink="/tabs/challenges">
            <div class="action-icon challenges">
              <ion-icon name="trophy"></ion-icon>
            </div>
            <span>Challenges</span>
          </ion-card>

          <ion-card class="action-card" button routerLink="/fasting">
            <div class="action-icon fasting">
              <ion-icon name="time"></ion-icon>
            </div>
            <span>Jeûne</span>
          </ion-card>
        </div>

        <!-- Stats Preview -->
        <div class="section-header">
          <h2>Cette semaine</h2>
          <ion-button fill="clear" size="small" routerLink="/statistics">
            Voir plus
          </ion-button>
        </div>

        <ion-card class="stats-preview-card">
          <ion-card-content>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-value">{{ weeklyAvgCalories }}</span>
                <span class="stat-label">Moy. calories</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ daysTracked }}/7</span>
                <span class="stat-label">Jours suivis</span>
              </div>
              <div class="stat-item">
                <span class="stat-value" [class.success]="goalReached">{{ goalReached ? 'Oui' : 'Non' }}</span>
                <span class="stat-label">Objectif atteint</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Premium Banner (if not premium) -->
        <ion-card class="premium-banner" *ngIf="!user?.isPremium" button routerLink="/premium">
          <ion-card-content>
            <div class="premium-content">
              <ion-icon name="star"></ion-icon>
              <div class="premium-text">
                <h3>Passez Premium</h3>
                <p>Débloquez toutes les recettes et fonctionnalités</p>
              </div>
              <ion-icon name="chevron-forward"></ion-icon>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    ion-toolbar {
      --padding-start: var(--mlice-spacing-md);
      --padding-end: var(--mlice-spacing-md);
    }

    .greeting {
      font-size: var(--mlice-font-size-lg);
      font-weight: var(--mlice-font-weight-semibold);
    }

    .home-container {
      padding-bottom: var(--mlice-spacing-xl);
    }

    .date-display {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--mlice-spacing-sm);
      padding: var(--mlice-spacing-sm) 0;
      color: var(--mlice-text-secondary);
      font-size: var(--mlice-font-size-body);
      text-transform: capitalize;
    }

    .calorie-card {
      background: var(--mlice-gradient-primary);
      color: white;
      margin: var(--mlice-spacing-md);
    }

    .calorie-card ion-card-content {
      padding: var(--mlice-spacing-lg);
    }

    .calorie-card app-calorie-progress {
      --ion-color-primary: white;
    }

    .macros-card {
      margin: var(--mlice-spacing-md);
    }

    .macros-card ion-card-title {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--mlice-spacing-md) var(--mlice-spacing-md) var(--mlice-spacing-sm);
    }

    .section-header h2 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0;
    }

    .section-header ion-button {
      --color: var(--ion-color-primary);
      font-size: var(--mlice-font-size-sm);
    }

    .quick-actions {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--mlice-spacing-sm);
      padding: 0 var(--mlice-spacing-md);
    }

    .action-card {
      margin: 0;
      text-align: center;
      padding: var(--mlice-spacing-md) var(--mlice-spacing-xs);
    }

    .action-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--mlice-radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--mlice-spacing-sm);
    }

    .action-icon ion-icon {
      font-size: 24px;
      color: white;
    }

    .action-icon.add-meal {
      background: var(--ion-color-primary);
    }

    .action-icon.recipes {
      background: var(--ion-color-secondary);
    }

    .action-icon.challenges {
      background: var(--ion-color-success);
    }

    .action-icon.fasting {
      background: var(--ion-color-tertiary);
    }

    .action-card span {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-secondary);
      font-weight: var(--mlice-font-weight-medium);
    }

    .stats-preview-card {
      margin: 0 var(--mlice-spacing-md);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--mlice-spacing-md);
      text-align: center;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
    }

    .stat-value.success {
      color: var(--ion-color-success);
    }

    .stat-label {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
      margin-top: 4px;
    }

    .premium-banner {
      margin: var(--mlice-spacing-md);
      background: var(--mlice-gradient-premium);
      color: white;
    }

    .premium-content {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-md);
    }

    .premium-content > ion-icon:first-child {
      font-size: 32px;
      color: var(--ion-color-secondary);
    }

    .premium-text {
      flex: 1;
    }

    .premium-text h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 4px;
    }

    .premium-text p {
      font-size: var(--mlice-font-size-sm);
      margin: 0;
      opacity: 0.9;
    }

    .premium-content > ion-icon:last-child {
      font-size: 20px;
      opacity: 0.7;
    }
  `]
})
export class HomePage implements OnInit {
  user: User | null = null;
  today = new Date();
  dailyNutrition: DailyNutrition = {
    date: '',
    totalCalories: 0,
    totalCarbs: 0,
    totalProtein: 0,
    totalFat: 0,
    entries: []
  };
  calorieResult: DailyCaloriesResult | null = null;
  weeklyAvgCalories = 0;
  daysTracked = 0;
  goalReached = false;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private nutritionService: NutritionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadNutritionData();
  }

  getUserFirstName(): string {
    return this.user?.name?.split(' ')[0] || 'Utilisateur';
  }

  private loadUserData(): void {
    this.authService.currentUser$.subscribe(user => {
      this.user = user;
      if (user) {
        this.calorieResult = this.nutritionService.calculateDailyCalories(user);
      }
    });
  }

  private loadNutritionData(): void {
    const todayStr = this.today.toISOString().split('T')[0];
    this.dailyNutrition = this.nutritionService.getDailyNutrition(todayStr);

    // Get weekly stats
    const weekStart = new Date(this.today);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weeklyStats = this.nutritionService.getWeeklyStats(weekStart);
    
    this.weeklyAvgCalories = weeklyStats.averageCalories;
    this.daysTracked = weeklyStats.dailyStats.filter(d => d.calories > 0).length;
    
    if (this.calorieResult) {
      const tolerance = this.calorieResult.targetCalories * 0.1;
      this.goalReached = Math.abs(this.dailyNutrition.totalCalories - this.calorieResult.targetCalories) <= tolerance;
    }
  }
}
