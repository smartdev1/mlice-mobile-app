import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { ChallengesService, UserService } from '../../core/services';
import { Challenge, UserChallenge } from '../../core/models';

@Component({
  selector: 'app-challenges',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterLink],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Challenges</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <!-- Active Challenges -->
      <div class="section" *ngIf="activeChallenges.length > 0">
        <h2 class="section-title">En cours</h2>
        <ion-card *ngFor="let uc of activeChallenges" class="active-challenge-card">
          <ion-card-content>
            <div class="active-challenge-header">
              <h3>{{ uc.challenge.title }}</h3>
              <ion-badge color="success">Jour {{ uc.currentDay }}/{{ uc.challenge.duration }}</ion-badge>
            </div>
            <div class="progress-container">
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="uc.progress"></div>
              </div>
              <span class="progress-text">{{ uc.progress }}%</span>
            </div>
            <div class="active-challenge-actions">
              <ion-button fill="outline" size="small" color="danger" (click)="stopChallenge(uc)">
                Abandonner
              </ion-button>
              <ion-button size="small" (click)="completeDay(uc)">
                <ion-icon name="checkmark" slot="start"></ion-icon>
                Valider le jour
              </ion-button>
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Category Filter -->
      <div class="category-filter">
        <ion-segment [(ngModel)]="selectedCategory" (ionChange)="filterChallenges()">
          <ion-segment-button value="all">
            <ion-label>Tous</ion-label>
          </ion-segment-button>
          <ion-segment-button value="nutrition">
            <ion-label>Nutrition</ion-label>
          </ion-segment-button>
          <ion-segment-button value="wellness">
            <ion-label>Bien-être</ion-label>
          </ion-segment-button>
          <ion-segment-button value="fasting">
            <ion-label>Jeûne</ion-label>
          </ion-segment-button>
        </ion-segment>
      </div>

      <!-- Challenges List -->
      <div class="challenges-list">
        <ion-card *ngFor="let challenge of filteredChallenges" class="challenge-card" button (click)="openChallenge(challenge)">
          <img [src]="challenge.imageUrl" class="challenge-image" />
          <div class="challenge-overlay">
            <ion-badge *ngIf="challenge.isPremium" color="warning" class="premium-badge">
              <ion-icon name="star"></ion-icon> Premium
            </ion-badge>
          </div>
          <ion-card-content>
            <h3>{{ challenge.title }}</h3>
            <p>{{ challenge.description }}</p>
            <div class="challenge-meta">
              <span class="meta-item">
                <ion-icon name="calendar-outline"></ion-icon>
                {{ challenge.duration }} jours
              </span>
              <span class="meta-item">
                <ion-icon name="people-outline"></ion-icon>
                {{ challenge.participants }} participants
              </span>
            </div>
            <div class="challenge-difficulty" [attr.data-difficulty]="challenge.difficulty">
              {{ getDifficultyLabel(challenge.difficulty) }}
            </div>
          </ion-card-content>
        </ion-card>
      </div>

      <!-- Challenge Detail Modal -->
      <ion-modal [isOpen]="isDetailOpen" (didDismiss)="isDetailOpen = false">
        <ng-template>
          <ion-header>
            <ion-toolbar>
              <ion-buttons slot="start">
                <ion-button (click)="isDetailOpen = false">
                  <ion-icon name="close"></ion-icon>
                </ion-button>
              </ion-buttons>
              <ion-title>Détails</ion-title>
            </ion-toolbar>
          </ion-header>
          <ion-content *ngIf="selectedChallenge">
            <img [src]="selectedChallenge.imageUrl" class="detail-image" />
            
            <div class="detail-content">
              <!-- Premium Lock -->
              <div class="premium-lock" *ngIf="selectedChallenge.isPremium && !isPremium">
                <ion-icon name="lock-closed"></ion-icon>
                <h3>Challenge Premium</h3>
                <p>Passez à Premium pour débloquer ce challenge</p>
                <ion-button routerLink="/premium" (click)="isDetailOpen = false">
                  Passer Premium
                </ion-button>
              </div>

              <div *ngIf="!selectedChallenge.isPremium || isPremium">
                <h2>{{ selectedChallenge.title }}</h2>
                <p class="description">{{ selectedChallenge.description }}</p>

                <div class="detail-meta">
                  <div class="meta-card">
                    <ion-icon name="calendar-outline"></ion-icon>
                    <span class="value">{{ selectedChallenge.duration }}</span>
                    <span class="label">Jours</span>
                  </div>
                  <div class="meta-card">
                    <ion-icon name="speedometer-outline"></ion-icon>
                    <span class="value">{{ getDifficultyLabel(selectedChallenge.difficulty) }}</span>
                    <span class="label">Difficulté</span>
                  </div>
                  <div class="meta-card">
                    <ion-icon name="people-outline"></ion-icon>
                    <span class="value">{{ selectedChallenge.participants }}</span>
                    <span class="label">Participants</span>
                  </div>
                </div>

                <div class="section">
                  <h3>Objectifs</h3>
                  <ion-list>
                    <ion-item *ngFor="let goal of selectedChallenge.goals" lines="none">
                      <ion-icon name="checkmark-circle" slot="start" color="success"></ion-icon>
                      <ion-label>{{ goal }}</ion-label>
                    </ion-item>
                  </ion-list>
                </div>

                <div class="section" *ngIf="selectedChallenge.rewards">
                  <h3>Récompenses</h3>
                  <div class="rewards-card">
                    <ion-icon name="trophy" color="warning"></ion-icon>
                    <span>{{ selectedChallenge.rewards }}</span>
                  </div>
                </div>

                <ion-button 
                  expand="block" 
                  class="start-btn"
                  [disabled]="isStarted(selectedChallenge.id)"
                  (click)="startChallenge(selectedChallenge)"
                >
                  <ion-icon name="play" slot="start"></ion-icon>
                  {{ isStarted(selectedChallenge.id) ? 'Déjà en cours' : 'Commencer le challenge' }}
                </ion-button>
              </div>
            </div>
          </ion-content>
        </ng-template>
      </ion-modal>
    </ion-content>
  `,
  styles: [`
    .section {
      padding: var(--mlice-spacing-md);
    }

    .section-title {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 var(--mlice-spacing-sm);
      color: var(--mlice-text-primary);
    }

    .active-challenge-card {
      background: var(--mlice-gradient-success);
      color: white;
      margin: 0;
    }

    .active-challenge-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--mlice-spacing-md);
    }

    .active-challenge-header h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0;
    }

    .progress-container {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-sm);
      margin-bottom: var(--mlice-spacing-md);
    }

    .progress-bar {
      flex: 1;
      height: 8px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: var(--mlice-radius-xl);
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: white;
      border-radius: var(--mlice-radius-xl);
    }

    .progress-text {
      font-weight: var(--mlice-font-weight-semibold);
      min-width: 40px;
    }

    .active-challenge-actions {
      display: flex;
      justify-content: space-between;
      gap: var(--mlice-spacing-sm);
    }

    .active-challenge-actions ion-button {
      --color: white;
      --border-color: white;
    }

    .category-filter {
      padding: var(--mlice-spacing-sm) var(--mlice-spacing-md);
    }

    .challenges-list {
      padding: 0 var(--mlice-spacing-md);
    }

    .challenge-card {
      margin-bottom: var(--mlice-spacing-md);
      overflow: hidden;
    }

    .challenge-image {
      width: 100%;
      height: 150px;
      object-fit: cover;
    }

    .challenge-overlay {
      position: absolute;
      top: var(--mlice-spacing-sm);
      right: var(--mlice-spacing-sm);
    }

    .premium-badge ion-icon {
      font-size: 10px;
    }

    .challenge-card h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 var(--mlice-spacing-xs);
    }

    .challenge-card p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: 0 0 var(--mlice-spacing-sm);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .challenge-meta {
      display: flex;
      gap: var(--mlice-spacing-md);
      margin-bottom: var(--mlice-spacing-sm);
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-xs);
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .meta-item ion-icon {
      font-size: 16px;
    }

    .challenge-difficulty {
      display: inline-block;
      font-size: var(--mlice-font-size-xs);
      font-weight: var(--mlice-font-weight-medium);
      padding: 4px 12px;
      border-radius: var(--mlice-radius-xl);
      background: rgba(142, 68, 173, 0.1);
      color: var(--ion-color-primary);
    }

    .challenge-difficulty[data-difficulty="easy"] {
      background: rgba(39, 174, 96, 0.1);
      color: var(--ion-color-success);
    }

    .challenge-difficulty[data-difficulty="hard"] {
      background: rgba(231, 76, 60, 0.1);
      color: var(--ion-color-danger);
    }

    .detail-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }

    .detail-content {
      padding: var(--mlice-spacing-lg);
    }

    .detail-content h2 {
      font-size: var(--mlice-font-size-xl);
      margin: 0 0 var(--mlice-spacing-sm);
    }

    .detail-content .description {
      color: var(--mlice-text-secondary);
      line-height: 1.6;
      margin-bottom: var(--mlice-spacing-lg);
    }

    .detail-meta {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--mlice-spacing-sm);
      margin-bottom: var(--mlice-spacing-lg);
    }

    .meta-card {
      text-align: center;
      padding: var(--mlice-spacing-md);
      background: var(--mlice-bg-light);
      border-radius: var(--mlice-radius-md);
    }

    .meta-card ion-icon {
      font-size: 24px;
      color: var(--ion-color-primary);
      display: block;
      margin-bottom: var(--mlice-spacing-xs);
    }

    .meta-card .value {
      display: block;
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--mlice-text-primary);
    }

    .meta-card .label {
      font-size: var(--mlice-font-size-xs);
      color: var(--mlice-text-muted);
    }

    .detail-content .section {
      margin-bottom: var(--mlice-spacing-lg);
      padding: 0;
    }

    .detail-content .section h3 {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin-bottom: var(--mlice-spacing-sm);
    }

    .detail-content ion-list {
      background: transparent;
    }

    .detail-content ion-item {
      --background: transparent;
      --padding-start: 0;
    }

    .rewards-card {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-md);
      padding: var(--mlice-spacing-md);
      background: rgba(243, 156, 18, 0.1);
      border-radius: var(--mlice-radius-md);
    }

    .rewards-card ion-icon {
      font-size: 24px;
    }

    .start-btn {
      margin-top: var(--mlice-spacing-lg);
      --background: var(--mlice-gradient-primary);
    }

    .premium-lock {
      text-align: center;
      padding: var(--mlice-spacing-xxl);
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
  `]
})
export class ChallengesPage implements OnInit {
  challenges: Challenge[] = [];
  filteredChallenges: Challenge[] = [];
  activeChallenges: UserChallenge[] = [];
  selectedChallenge: Challenge | null = null;
  selectedCategory = 'all';
  isDetailOpen = false;
  isPremium = false;

  constructor(
    private challengesService: ChallengesService,
    private userService: UserService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.loadChallenges();
    this.loadActiveChallenges();
    this.isPremium = this.userService.isPremium();
  }

  loadChallenges(): void {
    this.challengesService.getChallenges().subscribe(challenges => {
      this.challenges = challenges;
      this.filteredChallenges = challenges;
    });
  }

  loadActiveChallenges(): void {
    this.challengesService.getActiveChallenges().subscribe(challenges => {
      this.activeChallenges = challenges;
    });
  }

  filterChallenges(): void {
    if (this.selectedCategory === 'all') {
      this.filteredChallenges = this.challenges;
    } else {
      this.filteredChallenges = this.challenges.filter(c => c.category === this.selectedCategory);
    }
  }

  openChallenge(challenge: Challenge): void {
    this.selectedChallenge = challenge;
    this.isDetailOpen = true;
  }

  getDifficultyLabel(difficulty: string): string {
    const labels: Record<string, string> = {
      easy: 'Facile',
      medium: 'Moyen',
      hard: 'Difficile'
    };
    return labels[difficulty] || difficulty;
  }

  isStarted(challengeId: string): boolean {
    return this.challengesService.isStarted(challengeId);
  }

  async startChallenge(challenge: Challenge): Promise<void> {
    this.challengesService.startChallenge(challenge.id).subscribe({
      next: async () => {
        this.isDetailOpen = false;
        this.loadActiveChallenges();
        const toast = await this.toastCtrl.create({
          message: 'Challenge démarré !',
          duration: 2000,
          color: 'success'
        });
        toast.present();
      },
      error: async (err) => {
        const toast = await this.toastCtrl.create({
          message: err.message,
          duration: 2000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }

  async stopChallenge(userChallenge: UserChallenge): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Abandonner le challenge ?',
      message: 'Votre progression sera perdue.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Abandonner',
          role: 'destructive',
          handler: () => {
            this.challengesService.stopChallenge(userChallenge.id).subscribe(() => {
              this.loadActiveChallenges();
            });
          }
        }
      ]
    });
    await alert.present();
  }

  async completeDay(userChallenge: UserChallenge): Promise<void> {
    this.challengesService.completeDay(userChallenge.id).subscribe({
      next: async (updated) => {
        this.loadActiveChallenges();
        if (updated.status === 'completed') {
          const toast = await this.toastCtrl.create({
            message: 'Challenge terminé ! Félicitations !',
            duration: 3000,
            color: 'success'
          });
          toast.present();
        } else {
          const toast = await this.toastCtrl.create({
            message: 'Jour validé !',
            duration: 1500,
            color: 'success'
          });
          toast.present();
        }
      }
    });
  }
}
