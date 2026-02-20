import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { AuthService } from '../../core/services';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/profile"></ion-back-button>
        </ion-buttons>
        <ion-title>Paramètres</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="settings-container">
        <!-- Notifications -->
        <div class="section">
          <h2 class="section-title">Notifications</h2>
          <ion-list>
            <ion-item lines="none">
              <ion-icon name="notifications-outline" slot="start" color="primary"></ion-icon>
              <ion-label>
                <h3>Rappels de repas</h3>
                <p>Recevoir des rappels pour enregistrer vos repas</p>
              </ion-label>
              <ion-toggle [(ngModel)]="settings.mealReminders"></ion-toggle>
            </ion-item>
            <ion-item lines="none">
              <ion-icon name="water-outline" slot="start" color="primary"></ion-icon>
              <ion-label>
                <h3>Rappels d'hydratation</h3>
                <p>Rappels pour boire de l'eau</p>
              </ion-label>
              <ion-toggle [(ngModel)]="settings.waterReminders"></ion-toggle>
            </ion-item>
            <ion-item lines="none">
              <ion-icon name="trophy-outline" slot="start" color="primary"></ion-icon>
              <ion-label>
                <h3>Challenges</h3>
                <p>Notifications sur vos challenges en cours</p>
              </ion-label>
              <ion-toggle [(ngModel)]="settings.challengeNotifications"></ion-toggle>
            </ion-item>
          </ion-list>
        </div>

        <!-- Units -->
        <div class="section">
          <h2 class="section-title">Unités</h2>
          <ion-list>
            <ion-item lines="none">
              <ion-icon name="resize-outline" slot="start" color="secondary"></ion-icon>
              <ion-label>Système métrique</ion-label>
              <ion-select [(ngModel)]="settings.units" interface="action-sheet">
                <ion-select-option value="metric">Métrique (kg, cm)</ion-select-option>
                <ion-select-option value="imperial">Impérial (lb, ft)</ion-select-option>
              </ion-select>
            </ion-item>
          </ion-list>
        </div>

        <!-- App -->
        <div class="section">
          <h2 class="section-title">Application</h2>
          <ion-list>
            <ion-item lines="none">
              <ion-icon name="language-outline" slot="start" color="tertiary"></ion-icon>
              <ion-label>Langue</ion-label>
              <ion-select [(ngModel)]="settings.language" interface="action-sheet">
                <ion-select-option value="fr">Français</ion-select-option>
                <ion-select-option value="en">English</ion-select-option>
              </ion-select>
            </ion-item>
            <ion-item lines="none" button (click)="clearCache()">
              <ion-icon name="trash-outline" slot="start" color="warning"></ion-icon>
              <ion-label>
                <h3>Vider le cache</h3>
                <p>Libérer de l'espace de stockage</p>
              </ion-label>
            </ion-item>
          </ion-list>
        </div>

        <!-- About -->
        <div class="section">
          <h2 class="section-title">À propos</h2>
          <ion-list>
            <ion-item lines="none">
              <ion-icon name="information-circle-outline" slot="start" color="medium"></ion-icon>
              <ion-label>
                <h3>Version</h3>
                <p>1.0.0</p>
              </ion-label>
            </ion-item>
            <ion-item lines="none" button>
              <ion-icon name="document-text-outline" slot="start" color="medium"></ion-icon>
              <ion-label>Conditions d'utilisation</ion-label>
              <ion-icon name="chevron-forward" slot="end"></ion-icon>
            </ion-item>
            <ion-item lines="none" button>
              <ion-icon name="shield-checkmark-outline" slot="start" color="medium"></ion-icon>
              <ion-label>Politique de confidentialité</ion-label>
              <ion-icon name="chevron-forward" slot="end"></ion-icon>
            </ion-item>
            <ion-item lines="none" button>
              <ion-icon name="help-circle-outline" slot="start" color="medium"></ion-icon>
              <ion-label>Aide & Support</ion-label>
              <ion-icon name="chevron-forward" slot="end"></ion-icon>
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

        <p class="footer-text">M-LICE Beauté & Bien-être</p>
        <p class="footer-text">Made with ❤️ for your wellness</p>
      </div>
    </ion-content>
  `,
  styles: [`
    .settings-container {
      padding-bottom: var(--mlice-spacing-xxl);
    }

    .section {
      padding: var(--mlice-spacing-md);
    }

    .section-title {
      font-size: var(--mlice-font-size-sm);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: var(--mlice-spacing-sm);
      padding-left: var(--mlice-spacing-sm);
    }

    ion-list {
      background: transparent;
    }

    ion-item {
      --background: var(--mlice-bg-card);
      --border-radius: var(--mlice-radius-md);
      margin-bottom: var(--mlice-spacing-xs);
    }

    ion-item h3 {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-medium);
    }

    ion-item p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    ion-item ion-icon[slot="start"] {
      margin-right: var(--mlice-spacing-md);
    }

    .logout-btn {
      margin: var(--mlice-spacing-lg) var(--mlice-spacing-md);
    }

    .footer-text {
      text-align: center;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: var(--mlice-spacing-xs) 0;
    }
  `]
})
export class SettingsPage {
  settings = {
    mealReminders: true,
    waterReminders: false,
    challengeNotifications: true,
    units: 'metric',
    language: 'fr'
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async clearCache(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Vider le cache ?',
      message: 'Cette action supprimera les données en cache mais pas vos données personnelles.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Vider',
          handler: () => {
            // Mock cache clearing
            console.log('Cache cleared');
          }
        }
      ]
    });
    await alert.present();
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
