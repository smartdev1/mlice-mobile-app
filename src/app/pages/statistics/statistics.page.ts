import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NutritionService, AuthService } from '../../core/services';
import { WeeklyStats, MonthlyStats, DailyCaloriesResult } from '../../core/models';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Statistiques</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="stats-container">
        <!-- Period Selector -->
        <ion-segment [(ngModel)]="selectedPeriod" (ionChange)="loadStats()">
          <ion-segment-button value="week">
            <ion-label>Semaine</ion-label>
          </ion-segment-button>
          <ion-segment-button value="month">
            <ion-label>Mois</ion-label>
          </ion-segment-button>
        </ion-segment>

        <!-- Summary Card -->
        <ion-card class="summary-card">
          <ion-card-content>
            <div class="summary-grid">
              <div class="summary-item">
                <span class="summary-value">{{ getAverageCalories() }}</span>
                <span class="summary-label">Moy. kcal/jour</span>
              </div>
              <div class="summary-item">
                <span class="summary-value">{{ getTotalCalories() }}</span>
                <span class="summary-label">Total kcal</span>
              </div>
              <div class="summary-item">
                <span class="summary-value">{{ getDaysTracked() }}</span>
                <span class="summary-label">Jours suivis</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Target Progress -->
        <ion-card class="target-card">
          <ion-card-header>
            <ion-card-title>Objectif quotidien</ion-card-title>
            <ion-card-subtitle>{{ targetCalories }} kcal</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <div class="target-progress">
              <div class="progress-bar-container">
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill" [style.width.%]="getTargetProgress()"></div>
                </div>
                <span class="progress-label">{{ getTargetProgress() }}% atteint en moyenne</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Daily Breakdown -->
        <ion-card class="breakdown-card">
          <ion-card-header>
            <ion-card-title>Détails journaliers</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="daily-bars" *ngIf="selectedPeriod === 'week' && weeklyStats">
              <div class="day-bar" *ngFor="let day of weeklyStats.dailyStats; let i = index">
                <div class="bar-container">
                  <div 
                    class="bar-fill" 
                    [style.height.%]="getBarHeight(day.calories)"
                    [class.over]="day.calories > targetCalories"
                  ></div>
                </div>
                <span class="day-label">{{ getDayLabel(i) }}</span>
                <span class="day-value">{{ day.calories || '-' }}</span>
              </div>
            </div>

            <ion-list *ngIf="selectedPeriod === 'month' && monthlyStats">
              <ion-item *ngFor="let day of getMonthDaysWithData()">
                <ion-label>
                  <h3>{{ day.date | date:'EEEE d':'':'fr-FR' }}</h3>
                </ion-label>
                <ion-note slot="end" [color]="day.calories > targetCalories ? 'danger' : 'primary'">
                  {{ day.calories }} kcal
                </ion-note>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Macros Summary -->
        <ion-card class="macros-summary-card">
          <ion-card-header>
            <ion-card-title>Répartition macros</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="macros-chart">
              <div class="macro-bar carbs">
                <div class="macro-fill" [style.width.%]="getMacroPercent('carbs')"></div>
              </div>
              <div class="macro-bar protein">
                <div class="macro-fill" [style.width.%]="getMacroPercent('protein')"></div>
              </div>
              <div class="macro-bar fat">
                <div class="macro-fill" [style.width.%]="getMacroPercent('fat')"></div>
              </div>
            </div>
            <div class="macros-legend">
              <div class="legend-item">
                <span class="legend-dot carbs"></span>
                <span>Glucides {{ getAverageMacros().carbs }}g</span>
              </div>
              <div class="legend-item">
                <span class="legend-dot protein"></span>
                <span>Protéines {{ getAverageMacros().protein }}g</span>
              </div>
              <div class="legend-item">
                <span class="legend-dot fat"></span>
                <span>Lipides {{ getAverageMacros().fat }}g</span>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .stats-container {
      padding-bottom: var(--mlice-spacing-xl);
    }

    ion-segment {
      margin: var(--mlice-spacing-md);
    }

    .summary-card {
      background: var(--mlice-gradient-primary);
      color: white;
      margin: var(--mlice-spacing-md);
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--mlice-spacing-md);
      text-align: center;
    }

    .summary-item {
      display: flex;
      flex-direction: column;
    }

    .summary-value {
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-bold);
    }

    .summary-label {
      font-size: var(--mlice-font-size-xs);
      opacity: 0.9;
    }

    .target-card, .breakdown-card, .macros-summary-card {
      margin: var(--mlice-spacing-md);
    }

    .target-card ion-card-title {
      font-size: var(--mlice-font-size-md);
    }

    .target-card ion-card-subtitle {
      color: var(--ion-color-primary);
      font-weight: var(--mlice-font-weight-semibold);
    }

    .progress-bar-container {
      margin-top: var(--mlice-spacing-sm);
    }

    .progress-bar-bg {
      height: 12px;
      background: var(--mlice-border-color);
      border-radius: var(--mlice-radius-xl);
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      background: var(--mlice-gradient-primary);
      border-radius: var(--mlice-radius-xl);
      transition: width 0.5s ease;
    }

    .progress-label {
      display: block;
      text-align: center;
      margin-top: var(--mlice-spacing-sm);
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .daily-bars {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      height: 180px;
      padding-top: var(--mlice-spacing-md);
    }

    .day-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
    }

    .bar-container {
      width: 24px;
      height: 120px;
      background: var(--mlice-border-color);
      border-radius: var(--mlice-radius-sm);
      display: flex;
      align-items: flex-end;
      overflow: hidden;
    }

    .bar-fill {
      width: 100%;
      background: var(--mlice-gradient-primary);
      border-radius: var(--mlice-radius-sm);
      transition: height 0.5s ease;
      min-height: 4px;
    }

    .bar-fill.over {
      background: var(--ion-color-danger);
    }

    .day-label {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
      margin-top: var(--mlice-spacing-sm);
      font-weight: var(--mlice-font-weight-medium);
    }

    .day-value {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-secondary);
    }

    .macros-chart {
      display: flex;
      flex-direction: column;
      gap: var(--mlice-spacing-sm);
      margin-bottom: var(--mlice-spacing-md);
    }

    .macro-bar {
      height: 24px;
      background: var(--mlice-border-color);
      border-radius: var(--mlice-radius-sm);
      overflow: hidden;
    }

    .macro-fill {
      height: 100%;
      border-radius: var(--mlice-radius-sm);
      transition: width 0.5s ease;
    }

    .macro-bar.carbs .macro-fill {
      background: var(--mlice-carbs-color);
    }

    .macro-bar.protein .macro-fill {
      background: var(--mlice-protein-color);
    }

    .macro-bar.fat .macro-fill {
      background: var(--mlice-fat-color);
    }

    .macros-legend {
      display: flex;
      justify-content: space-around;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-xs);
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-secondary);
    }

    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: var(--mlice-radius-full);
    }

    .legend-dot.carbs {
      background: var(--mlice-carbs-color);
    }

    .legend-dot.protein {
      background: var(--mlice-protein-color);
    }

    .legend-dot.fat {
      background: var(--mlice-fat-color);
    }

    ion-item h3 {
      text-transform: capitalize;
    }
  `]
})
export class StatisticsPage implements OnInit {
  selectedPeriod: 'week' | 'month' = 'week';
  weeklyStats: WeeklyStats | null = null;
  monthlyStats: MonthlyStats | null = null;
  targetCalories = 2000;

  private dayLabels = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  constructor(
    private nutritionService: NutritionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        const result = this.nutritionService.calculateDailyCalories(user);
        this.targetCalories = result.targetCalories;
      }
    });
    this.loadStats();
  }

  loadStats(): void {
    const today = new Date();
    
    if (this.selectedPeriod === 'week') {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      this.weeklyStats = this.nutritionService.getWeeklyStats(weekStart);
    } else {
      this.monthlyStats = this.nutritionService.getMonthlyStats(today.getMonth(), today.getFullYear());
    }
  }

  getAverageCalories(): number {
    if (this.selectedPeriod === 'week' && this.weeklyStats) {
      return this.weeklyStats.averageCalories;
    }
    if (this.selectedPeriod === 'month' && this.monthlyStats) {
      return this.monthlyStats.averageCalories;
    }
    return 0;
  }

  getTotalCalories(): number {
    if (this.selectedPeriod === 'week' && this.weeklyStats) {
      return this.weeklyStats.totalCalories;
    }
    if (this.selectedPeriod === 'month' && this.monthlyStats) {
      return this.monthlyStats.totalCalories;
    }
    return 0;
  }

  getDaysTracked(): number {
    if (this.selectedPeriod === 'week' && this.weeklyStats) {
      return this.weeklyStats.dailyStats.filter(d => d.calories > 0).length;
    }
    if (this.selectedPeriod === 'month' && this.monthlyStats) {
      return this.monthlyStats.dailyStats.filter(d => d.calories > 0).length;
    }
    return 0;
  }

  getTargetProgress(): number {
    const avg = this.getAverageCalories();
    if (avg === 0) return 0;
    return Math.min(Math.round((avg / this.targetCalories) * 100), 100);
  }

  getDayLabel(index: number): string {
    return this.dayLabels[index];
  }

  getBarHeight(calories: number): number {
    if (!calories) return 0;
    return Math.min((calories / this.targetCalories) * 100, 100);
  }

  getMonthDaysWithData(): any[] {
    if (!this.monthlyStats) return [];
    return this.monthlyStats.dailyStats.filter(d => d.calories > 0).slice(-10);
  }

  getAverageMacros(): { carbs: number; protein: number; fat: number } {
    if (this.selectedPeriod === 'week' && this.weeklyStats) {
      return {
        carbs: this.weeklyStats.averageCarbs,
        protein: this.weeklyStats.averageProtein,
        fat: this.weeklyStats.averageFat
      };
    }
    return { carbs: 0, protein: 0, fat: 0 };
  }

  getMacroPercent(macro: 'carbs' | 'protein' | 'fat'): number {
    const macros = this.getAverageMacros();
    const total = macros.carbs + macros.protein + macros.fat;
    if (total === 0) return 33;
    return Math.round((macros[macro] / total) * 100);
  }
}
