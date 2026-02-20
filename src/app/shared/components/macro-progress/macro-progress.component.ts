import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

interface MacroData {
  current: number;
  target: number;
}

@Component({
  selector: 'app-macro-progress',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <div class="macro-progress-container">
      <div class="macro-item">
        <div class="macro-header">
          <div class="macro-icon carbs">
            <ion-icon name="leaf-outline"></ion-icon>
          </div>
          <div class="macro-info">
            <span class="macro-name">Glucides</span>
            <span class="macro-values">{{ carbs.current }}g / {{ carbs.target }}g</span>
          </div>
          <span class="macro-percent">{{ getCarbsPercent() }}%</span>
        </div>
        <div class="progress-bar progress-carbs">
          <div class="progress-fill" [style.width.%]="getCarbsPercent()"></div>
        </div>
      </div>

      <div class="macro-item">
        <div class="macro-header">
          <div class="macro-icon protein">
            <ion-icon name="fitness-outline"></ion-icon>
          </div>
          <div class="macro-info">
            <span class="macro-name">Protéines</span>
            <span class="macro-values">{{ protein.current }}g / {{ protein.target }}g</span>
          </div>
          <span class="macro-percent">{{ getProteinPercent() }}%</span>
        </div>
        <div class="progress-bar progress-protein">
          <div class="progress-fill" [style.width.%]="getProteinPercent()"></div>
        </div>
      </div>

      <div class="macro-item">
        <div class="macro-header">
          <div class="macro-icon fat">
            <ion-icon name="water-outline"></ion-icon>
          </div>
          <div class="macro-info">
            <span class="macro-name">Lipides</span>
            <span class="macro-values">{{ fat.current }}g / {{ fat.target }}g</span>
          </div>
          <span class="macro-percent">{{ getFatPercent() }}%</span>
        </div>
        <div class="progress-bar progress-fat">
          <div class="progress-fill" [style.width.%]="getFatPercent()"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .macro-progress-container {
      display: flex;
      flex-direction: column;
      gap: var(--mlice-spacing-md);
    }

    .macro-item {
      padding: var(--mlice-spacing-sm) 0;
    }

    .macro-header {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-sm);
      margin-bottom: var(--mlice-spacing-sm);
    }

    .macro-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--mlice-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .macro-icon ion-icon {
      font-size: 18px;
      color: white;
    }

    .macro-icon.carbs {
      background: var(--mlice-carbs-color);
    }

    .macro-icon.protein {
      background: var(--mlice-protein-color);
    }

    .macro-icon.fat {
      background: var(--mlice-fat-color);
    }

    .macro-info {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .macro-name {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-medium);
      color: var(--mlice-text-primary);
    }

    .macro-values {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .macro-percent {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-secondary);
    }

    .progress-bar {
      height: 8px;
      background: var(--mlice-border-color);
      border-radius: var(--mlice-radius-xl);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      border-radius: var(--mlice-radius-xl);
      transition: width 0.4s ease-out;
      max-width: 100%;
    }

    .progress-carbs .progress-fill {
      background: linear-gradient(90deg, var(--mlice-carbs-color), #f5b041);
    }

    .progress-protein .progress-fill {
      background: linear-gradient(90deg, var(--mlice-protein-color), #ec7063);
    }

    .progress-fat .progress-fill {
      background: linear-gradient(90deg, var(--mlice-fat-color), #5dade2);
    }
  `]
})
export class MacroProgressComponent {
  @Input() carbs: MacroData = { current: 0, target: 250 };
  @Input() protein: MacroData = { current: 0, target: 100 };
  @Input() fat: MacroData = { current: 0, target: 65 };

  getCarbsPercent(): number {
    return Math.min(Math.round((this.carbs.current / this.carbs.target) * 100), 100);
  }

  getProteinPercent(): number {
    return Math.min(Math.round((this.protein.current / this.protein.target) * 100), 100);
  }

  getFatPercent(): number {
    return Math.min(Math.round((this.fat.current / this.fat.target) * 100), 100);
  }
}
