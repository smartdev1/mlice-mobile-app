import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { AuthService, UserService, NutritionService } from '../../core/services';
import { User, BMIResult, DailyCaloriesResult, ActivityLevel, Goal } from '../../core/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterLink],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Profil</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/settings">
            <ion-icon name="settings-outline"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="profile-container" *ngIf="user">
        <!-- Profile Header -->
        <div class="profile-header">
          <div class="avatar">
            <ion-icon name="person"></ion-icon>
          </div>
          <h1>{{ user.name }}</h1>
          <p>{{ user.email }}</p>
          <ion-chip *ngIf="user.isPremium" color="warning">
            <ion-icon name="star"></ion-icon>
            <ion-label>Premium</ion-label>
          </ion-chip>
        </div>

        <!-- Stats Cards -->
        <div class="stats-cards">
          <ion-card class="stat-card">
            <ion-card-content>
              <div class="stat-icon">
                <ion-icon name="body-outline"></ion-icon>
              </div>
              <span class="stat-value">{{ bmi?.value }}</span>
              <span class="stat-label">IMC</span>
              <ion-badge [color]="getBMIColor()">{{ getBMILabel() }}</ion-badge>
            </ion-card-content>
          </ion-card>

          <ion-card class="stat-card">
            <ion-card-content>
              <div class="stat-icon">
                <ion-icon name="flame-outline"></ion-icon>
              </div>
              <span class="stat-value">{{ calorieResult?.targetCalories }}</span>
              <span class="stat-label">Objectif kcal</span>
            </ion-card-content>
          </ion-card>
        </div>

        <!-- Edit Profile Section -->
        <div class="section">
          <div class="section-header">
            <h2>Informations personnelles</h2>
            <ion-button fill="clear" size="small" (click)="toggleEdit()">
              {{ isEditing ? 'Annuler' : 'Modifier' }}
            </ion-button>
          </div>

          <ion-list>
            <ion-item>
              <ion-label position="stacked">Nom</ion-label>
              <ion-input
                [(ngModel)]="editForm.name"
                [readonly]="!isEditing"
              ></ion-input>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Âge</ion-label>
              <ion-input
                type="number"
                [(ngModel)]="editForm.age"
                [readonly]="!isEditing"
              ></ion-input>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Sexe</ion-label>
              <ion-select [(ngModel)]="editForm.gender" [disabled]="!isEditing" interface="action-sheet">
                <ion-select-option value="female">Femme</ion-select-option>
                <ion-select-option value="male">Homme</ion-select-option>
              </ion-select>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Taille (cm)</ion-label>
              <ion-input
                type="number"
                [(ngModel)]="editForm.height"
                [readonly]="!isEditing"
              ></ion-input>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Poids (kg)</ion-label>
              <ion-input
                type="number"
                [(ngModel)]="editForm.weight"
                [readonly]="!isEditing"
              ></ion-input>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Niveau d'activité</ion-label>
              <ion-select [(ngModel)]="editForm.activityLevel" [disabled]="!isEditing" interface="action-sheet">
                <ion-select-option value="sedentary">Sédentaire</ion-select-option>
                <ion-select-option value="light">Légèrement actif</ion-select-option>
                <ion-select-option value="moderate">Modérément actif</ion-select-option>
                <ion-select-option value="active">Actif</ion-select-option>
                <ion-select-option value="very_active">Très actif</ion-select-option>
              </ion-select>
            </ion-item>

            <ion-item>
              <ion-label position="stacked">Objectif</ion-label>
              <ion-select [(ngModel)]="editForm.goal" [disabled]="!isEditing" interface="action-sheet">
                <ion-select-option value="lose">Perdre du poids</ion-select-option>
                <ion-select-option value="maintain">Maintenir</ion-select-option>
                <ion-select-option value="gain">Prendre du poids</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-list>

          <ion-button
            *ngIf="isEditing"
            expand="block"
            class="save-btn"
            (click)="saveProfile()"
          >
            Enregistrer les modifications
          </ion-button>
        </div>

        <!-- Quick Links -->
        <div class="section">
          <h2 class="section-title">Raccourcis</h2>
          <ion-list>
            <ion-item button routerLink="/statistics" detail>
              <ion-icon name="stats-chart-outline" slot="start" color="primary"></ion-icon>
              <ion-label>Mes statistiques</ion-label>
            </ion-item>
            <ion-item button routerLink="/shopping-list" detail>
              <ion-icon name="cart-outline" slot="start" color="secondary"></ion-icon>
              <ion-label>Liste de courses</ion-label>
            </ion-item>
            <ion-item button routerLink="/premium" detail *ngIf="!user.isPremium">
              <ion-icon name="star-outline" slot="start" color="warning"></ion-icon>
              <ion-label>Passer Premium</ion-label>
            </ion-item>
          </ion-list>
        </div>

        <!-- Logout -->
        <ion-button
          expand="block"
          fill="outline"
          color="danger"
          class="logout-btn"
          (click)="logout()"
        >
          <ion-icon name="log-out-outline" slot="start"></ion-icon>
          Déconnexion
        </ion-button>
      </div>
    </ion-content>
  `,
  styles: [`
    .profile-container {
      padding-bottom: var(--mlice-spacing-xl);
    }

    .profile-header {
      text-align: center;
      padding: var(--mlice-spacing-xl);
      background: var(--mlice-gradient-primary);
      color: white;
      margin-bottom: var(--mlice-spacing-md);
    }

    .avatar {
      width: 80px;
      height: 80px;
      border-radius: var(--mlice-radius-full);
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--mlice-spacing-md);
    }

    .avatar ion-icon {
      font-size: 40px;
    }

    .profile-header h1 {
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-bold);
      margin: 0 0 var(--mlice-spacing-xs);
    }

    .profile-header p {
      font-size: var(--mlice-font-size-body);
      opacity: 0.9;
      margin: 0 0 var(--mlice-spacing-sm);
    }

    .profile-header ion-chip {
      --background: rgba(255, 255, 255, 0.2);
      --color: white;
    }

    .stats-cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--mlice-spacing-md);
      padding: 0 var(--mlice-spacing-md);
      margin-top: -40px;
      position: relative;
      z-index: 10;
    }

    .stat-card {
      margin: 0;
      text-align: center;
    }

    .stat-card ion-card-content {
      padding: var(--mlice-spacing-md);
    }

    .stat-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--mlice-radius-sm);
      background: rgba(142, 68, 173, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--mlice-spacing-sm);
    }

    .stat-icon ion-icon {
      font-size: 22px;
      color: var(--ion-color-primary);
    }

    .stat-value {
      display: block;
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-bold);
      color: var(--mlice-text-primary);
    }

    .stat-label {
      display: block;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin-bottom: var(--mlice-spacing-xs);
    }

    .section {
      padding: var(--mlice-spacing-md);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--mlice-spacing-sm);
    }

    .section-header h2, .section-title {
      font-size: var(--mlice-font-size-md);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 var(--mlice-spacing-sm);
    }

    .section ion-list {
      background: transparent;
    }

    .section ion-item {
      --background: var(--mlice-bg-card);
      margin-bottom: var(--mlice-spacing-xs);
      border-radius: var(--mlice-radius-md);
    }

    .save-btn {
      margin-top: var(--mlice-spacing-lg);
      --background: var(--mlice-gradient-primary);
    }

    .logout-btn {
      margin: var(--mlice-spacing-lg) var(--mlice-spacing-md);
    }
  `]
})
export class ProfilePage implements OnInit {
  user: User | null = null;
  bmi: BMIResult | null = null;
  calorieResult: DailyCaloriesResult | null = null;
  isEditing = false;

  editForm = {
    name: '',
    age: 0,
    gender: 'female' as 'male' | 'female',
    height: 0,
    weight: 0,
    activityLevel: 'moderate' as ActivityLevel,
    goal: 'maintain' as Goal
  };

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private nutritionService: NutritionService,
    private router: Router,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.user = user;
      if (user) {
        this.bmi = this.nutritionService.calculateBMI(user.weight, user.height);
        this.calorieResult = this.nutritionService.calculateDailyCalories(user);
        this.resetForm();
      }
    });
  }

  resetForm(): void {
    if (this.user) {
      this.editForm = {
        name: this.user.name,
        age: this.user.age,
        gender: this.user.gender,
        height: this.user.height,
        weight: this.user.weight,
        activityLevel: this.user.activityLevel,
        goal: this.user.goal
      };
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      this.resetForm();
    }
  }

  getBMIColor(): string {
    if (!this.bmi) return 'medium';
    switch (this.bmi.category) {
      case 'underweight': return 'warning';
      case 'normal': return 'success';
      case 'overweight': return 'warning';
      case 'obese': return 'danger';
      default: return 'medium';
    }
  }

  getBMILabel(): string {
    if (!this.bmi) return '';
    const labels: Record<string, string> = {
      underweight: 'Insuffisant',
      normal: 'Normal',
      overweight: 'Surpoids',
      obese: 'Obésité'
    };
    return labels[this.bmi.category] || '';
  }

  async saveProfile(): Promise<void> {
    this.userService.updateProfile(this.editForm).subscribe({
      next: async () => {
        this.isEditing = false;
        const toast = await this.toastCtrl.create({
          message: 'Profil mis à jour',
          duration: 2000,
          color: 'success'
        });
        toast.present();
      },
      error: async (err) => {
        const toast = await this.toastCtrl.create({
          message: err.message || 'Erreur lors de la mise à jour',
          duration: 2000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }

  async logout(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Déconnexion',
      message: 'Voulez-vous vraiment vous déconnecter ?',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Déconnexion',
          role: 'destructive',
          handler: () => {
            this.authService.logout().subscribe(() => {
              this.router.navigate(['/login']);
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
