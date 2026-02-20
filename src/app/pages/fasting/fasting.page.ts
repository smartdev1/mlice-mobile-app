import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { FastingService } from '../../core/services';
import { FastingSession } from '../../core/models';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-fasting',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Jeûne intermittent</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="fasting-container">
        <!-- Timer Circle -->
        <div class="timer-section" [class.active]="isActive">
          <div class="timer-circle">
            <svg viewBox="0 0 100 100">
              <circle class="bg" cx="50" cy="50" r="45"/>
              <circle 
                class="progress" 
                cx="50" 
                cy="50" 
                r="45"
                [style.stroke-dashoffset]="getDashOffset()"
              />
            </svg>
            <div class="timer-content">
              <span class="timer-value">{{ formatTime(elapsedSeconds) }}</span>
              <span class="timer-label">{{ isActive ? 'écoulé' : 'Prêt' }}</span>
            </div>
          </div>

          <div class="timer-info" *ngIf="isActive && activeSession">
            <div class="info-item">
              <span class="label">Objectif</span>
              <span class="value">{{ activeSession.targetDuration }}h</span>
            </div>
            <div class="info-item">
              <span class="label">Restant</span>
              <span class="value">{{ formatTime(remainingSeconds) }}</span>
            </div>
            <div class="info-item">
              <span class="label">Progression</span>
              <span class="value">{{ progress | number:'1.0-0' }}%</span>
            </div>
          </div>
        </div>

        <!-- Fasting Type Selection -->
        <div class="type-section" *ngIf="!isActive">
          <h3>Choisir un protocole</h3>
          <div class="type-grid">
            <ion-card 
              *ngFor="let type of fastingTypes"
              [class.selected]="selectedType === type.id"
              (click)="selectType(type.id)"
              button
            >
              <ion-card-content>
                <span class="type-name">{{ type.label }}</span>
                <span class="type-desc" *ngIf="type.id !== 'custom'">
                  {{ type.fastingHours }}h jeûne / {{ type.eatingHours }}h repas
                </span>
                <span class="type-desc" *ngIf="type.id === 'custom'">
                  Définir une durée
                </span>
              </ion-card-content>
            </ion-card>
          </div>

          <ion-item *ngIf="selectedType === 'custom'" class="custom-input">
            <ion-label position="stacked">Durée du jeûne (heures)</ion-label>
            <ion-input type="number" [(ngModel)]="customHours" min="1" max="72"></ion-input>
          </ion-item>
        </div>

        <!-- Action Buttons -->
        <div class="action-section">
          <ion-button 
            *ngIf="!isActive"
            expand="block" 
            class="start-btn"
            (click)="startFasting()"
            [disabled]="!selectedType"
          >
            <ion-icon name="play" slot="start"></ion-icon>
            Commencer le jeûne
          </ion-button>

          <ion-button 
            *ngIf="isActive"
            expand="block" 
            color="danger"
            (click)="stopFasting()"
          >
            <ion-icon name="stop" slot="start"></ion-icon>
            Arrêter le jeûne
          </ion-button>
        </div>

        <!-- History -->
        <div class="history-section">
          <h3>Historique</h3>
          <ion-list *ngIf="history.length > 0">
            <ion-item *ngFor="let session of history" lines="full">
              <ion-icon 
                [name]="session.status === 'completed' ? 'checkmark-circle' : 'close-circle'" 
                [color]="session.status === 'completed' ? 'success' : 'danger'"
                slot="start"
              ></ion-icon>
              <ion-label>
                <h3>{{ session.type }} - {{ session.targetDuration }}h</h3>
                <p>{{ session.startTime | date:'d MMM yyyy, HH:mm':'':'fr-FR' }}</p>
              </ion-label>
              <ion-note slot="end">
                {{ formatMinutes(session.actualDuration || 0) }}
              </ion-note>
            </ion-item>
          </ion-list>
          <div class="empty-history" *ngIf="history.length === 0">
            <ion-icon name="time-outline"></ion-icon>
            <p>Aucun jeûne enregistré</p>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .fasting-container {
      padding: var(--mlice-spacing-md);
      padding-bottom: var(--mlice-spacing-xxl);
    }

    .timer-section {
      text-align: center;
      padding: var(--mlice-spacing-xl) 0;
    }

    .timer-circle {
      position: relative;
      width: 240px;
      height: 240px;
      margin: 0 auto var(--mlice-spacing-lg);
    }

    .timer-circle svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .timer-circle circle {
      fill: none;
      stroke-width: 8;
      stroke-linecap: round;
    }

    .timer-circle .bg {
      stroke: var(--mlice-border-color);
    }

    .timer-circle .progress {
      stroke: var(--ion-color-primary);
      stroke-dasharray: 283;
      transition: stroke-dashoffset 1s linear;
    }

    .timer-section.active .timer-circle .progress {
      stroke: var(--ion-color-success);
    }

    .timer-content {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .timer-value {
      display: block;
      font-size: 36px;
      font-weight: var(--mlice-font-weight-bold);
      color: var(--mlice-text-primary);
    }

    .timer-label {
      font-size: var(--mlice-font-size-body);
      color: var(--mlice-text-muted);
    }

    .timer-info {
      display: flex;
      justify-content: center;
      gap: var(--mlice-spacing-xl);
    }

    .info-item {
      text-align: center;
    }

    .info-item .label {
      display: block;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .info-item .value {
      display: block;
      font-size: var(--mlice-font-size-lg);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--ion-color-success);
    }

    .type-section h3, .history-section h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin-bottom: var(--mlice-spacing-md);
    }

    .type-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--mlice-spacing-sm);
    }

    .type-grid ion-card {
      margin: 0;
      text-align: center;
      transition: all 0.2s ease;
    }

    .type-grid ion-card.selected {
      border: 2px solid var(--ion-color-primary);
      background: rgba(142, 68, 173, 0.05);
    }

    .type-name {
      display: block;
      font-size: var(--mlice-font-size-lg);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
    }

    .type-desc {
      display: block;
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
      margin-top: 4px;
    }

    .custom-input {
      margin-top: var(--mlice-spacing-md);
    }

    .action-section {
      padding: var(--mlice-spacing-lg) 0;
    }

    .start-btn {
      --background: var(--mlice-gradient-primary);
      height: 56px;
    }

    .history-section {
      margin-top: var(--mlice-spacing-lg);
    }

    .history-section ion-list {
      background: transparent;
    }

    .history-section ion-item {
      --background: var(--mlice-bg-card);
      margin-bottom: var(--mlice-spacing-xs);
      border-radius: var(--mlice-radius-md);
    }

    .history-section h3 {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-medium);
    }

    .empty-history {
      text-align: center;
      padding: var(--mlice-spacing-xl);
      color: var(--mlice-text-muted);
    }

    .empty-history ion-icon {
      font-size: 48px;
      margin-bottom: var(--mlice-spacing-sm);
    }
  `]
})
export class FastingPage implements OnInit, OnDestroy {
  isActive = false;
  activeSession: FastingSession | null = null;
  selectedType: string | null = null;
  customHours = 16;
  elapsedSeconds = 0;
  remainingSeconds = 0;
  progress = 0;
  history: FastingSession[] = [];
  fastingTypes: any[] = [];

  private timerSubscription?: Subscription;

  constructor(
    private fastingService: FastingService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.fastingTypes = this.fastingService.fastingTypes;
    this.checkActiveSession();
    this.loadHistory();
  }

  ngOnDestroy(): void {
    this.timerSubscription?.unsubscribe();
  }

  checkActiveSession(): void {
    this.activeSession = this.fastingService.getActiveSession();
    this.isActive = this.activeSession !== null;
    
    if (this.isActive) {
      this.startTimer();
    }
  }

  loadHistory(): void {
    this.fastingService.getSessionHistory().subscribe(sessions => {
      this.history = sessions;
    });
  }

  selectType(typeId: string): void {
    this.selectedType = typeId;
  }

  startFasting(): void {
    if (!this.selectedType) return;

    const hours = this.selectedType === 'custom' ? this.customHours : undefined;
    
    this.fastingService.startFasting(this.selectedType as any, hours).subscribe(async () => {
      this.checkActiveSession();
      const toast = await this.toastCtrl.create({
        message: 'Jeûne démarré !',
        duration: 2000,
        color: 'success'
      });
      toast.present();
    });
  }

  async stopFasting(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Arrêter le jeûne ?',
      message: 'Voulez-vous vraiment arrêter votre jeûne ?',
      buttons: [
        { text: 'Continuer', role: 'cancel' },
        {
          text: 'Arrêter',
          role: 'destructive',
          handler: () => {
            this.fastingService.stopFasting().subscribe(async (session) => {
              this.timerSubscription?.unsubscribe();
              this.isActive = false;
              this.activeSession = null;
              this.elapsedSeconds = 0;
              this.loadHistory();
              
              const message = session?.status === 'completed' 
                ? 'Félicitations ! Jeûne terminé !' 
                : 'Jeûne arrêté';
              const toast = await this.toastCtrl.create({
                message,
                duration: 2000,
                color: session?.status === 'completed' ? 'success' : 'warning'
              });
              toast.present();
            });
          }
        }
      ]
    });
    await alert.present();
  }

  private startTimer(): void {
    this.updateTimer();
    this.timerSubscription = interval(1000).subscribe(() => {
      this.updateTimer();
    });
  }

  private updateTimer(): void {
    this.elapsedSeconds = this.fastingService.getElapsedTime();
    this.remainingSeconds = this.fastingService.getRemainingTime();
    this.progress = this.fastingService.getProgress();
  }

  getDashOffset(): number {
    const circumference = 283;
    return circumference - (this.progress / 100) * circumference;
  }

  formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  formatMinutes(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }
}
