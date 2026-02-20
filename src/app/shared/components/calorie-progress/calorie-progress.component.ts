import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-calorie-progress',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <div class="calorie-progress-container">
      <div class="progress-circle" [style.--progress]="progressPercent + '%'">
        <svg viewBox="0 0 100 100">
          <circle class="bg" cx="50" cy="50" r="45"/>
          <circle 
            class="progress" 
            cx="50" 
            cy="50" 
            r="45"
            [style.stroke-dashoffset]="dashOffset"
          />
        </svg>
        <div class="progress-content">
          <span class="remaining" [class.over]="remaining < 0">{{ displayRemaining }}</span>
          <span class="label">{{ remaining >= 0 ? 'restant' : 'dépassé' }}</span>
        </div>
      </div>
      
      <div class="stats-row">
        <div class="stat">
          <span class="stat-value">{{ consumed }}</span>
          <span class="stat-label">Consommé</span>
        </div>
        <div class="stat target">
          <span class="stat-value">{{ target }}</span>
          <span class="stat-label">Objectif</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calorie-progress-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: var(--mlice-spacing-md);
    }

    .progress-circle {
      position: relative;
      width: 180px;
      height: 180px;
      margin-bottom: var(--mlice-spacing-lg);
    }

    svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    circle {
      fill: none;
      stroke-width: 8;
      stroke-linecap: round;
    }

    .bg {
      stroke: var(--mlice-border-color);
    }

    .progress {
      stroke: url(#gradient);
      stroke-dasharray: 283;
      transition: stroke-dashoffset 0.6s ease-out;
    }

    .progress-content {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .remaining {
      display: block;
      font-size: 36px;
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
      line-height: 1.1;
    }

    .remaining.over {
      color: var(--ion-color-danger);
    }

    .label {
      display: block;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin-top: 4px;
    }

    .stats-row {
      display: flex;
      justify-content: center;
      gap: var(--mlice-spacing-xl);
      width: 100%;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      display: block;
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-primary);
    }

    .stat-label {
      display: block;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .stat.target .stat-value {
      color: var(--ion-color-primary);
    }
  `]
})
export class CalorieProgressComponent implements OnChanges {
  @Input() consumed = 0;
  @Input() target = 2000;

  progressPercent = 0;
  dashOffset = 283;
  remaining = 0;
  displayRemaining = '0';

  ngOnChanges(changes: SimpleChanges): void {
    this.calculateProgress();
  }

  private calculateProgress(): void {
    this.remaining = this.target - this.consumed;
    this.displayRemaining = Math.abs(this.remaining).toString();
    
    const percent = Math.min((this.consumed / this.target) * 100, 100);
    this.progressPercent = percent;
    
    // Circle circumference = 2 * PI * r = 2 * 3.14159 * 45 ≈ 283
    const circumference = 283;
    this.dashOffset = circumference - (percent / 100) * circumference;
  }
}
