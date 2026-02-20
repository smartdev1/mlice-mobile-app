import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/services';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterLink],
  template: `
    <ion-content class="register-content">
      <div class="register-container">
        <div class="header-section">
          <ion-button fill="clear" class="back-btn" routerLink="/login">
            <ion-icon name="arrow-back"></ion-icon>
          </ion-button>
          <div class="header-text">
            <h1>Créer un compte</h1>
            <p>Rejoignez M-LICE pour votre bien-être</p>
          </div>
        </div>

        <div class="form-section">
          <form (ngSubmit)="onRegister()">
            <ion-item class="input-item" lines="none">
              <ion-icon name="person-outline" slot="start"></ion-icon>
              <ion-input
                type="text"
                placeholder="Votre nom"
                [(ngModel)]="name"
                name="name"
                required
              ></ion-input>
            </ion-item>

            <ion-item class="input-item" lines="none">
              <ion-icon name="mail-outline" slot="start"></ion-icon>
              <ion-input
                type="email"
                placeholder="Email"
                [(ngModel)]="email"
                name="email"
                required
              ></ion-input>
            </ion-item>

            <ion-item class="input-item" lines="none">
              <ion-icon name="lock-closed-outline" slot="start"></ion-icon>
              <ion-input
                [type]="showPassword ? 'text' : 'password'"
                placeholder="Mot de passe"
                [(ngModel)]="password"
                name="password"
                required
              ></ion-input>
              <ion-button fill="clear" slot="end" (click)="showPassword = !showPassword">
                <ion-icon [name]="showPassword ? 'eye-off-outline' : 'eye-outline'"></ion-icon>
              </ion-button>
            </ion-item>

            <ion-item class="input-item" lines="none">
              <ion-icon name="lock-closed-outline" slot="start"></ion-icon>
              <ion-input
                [type]="showPassword ? 'text' : 'password'"
                placeholder="Confirmer le mot de passe"
                [(ngModel)]="confirmPassword"
                name="confirmPassword"
                required
              ></ion-input>
            </ion-item>

            <div class="password-requirements" *ngIf="password.length > 0">
              <p [class.valid]="password.length >= 6">
                <ion-icon [name]="password.length >= 6 ? 'checkmark-circle' : 'ellipse-outline'"></ion-icon>
                Au moins 6 caractères
              </p>
              <p [class.valid]="password === confirmPassword && confirmPassword.length > 0">
                <ion-icon [name]="password === confirmPassword && confirmPassword.length > 0 ? 'checkmark-circle' : 'ellipse-outline'"></ion-icon>
                Mots de passe identiques
              </p>
            </div>

            <ion-button expand="block" type="submit" class="register-btn" [disabled]="!isFormValid()">
              Créer mon compte
            </ion-button>
          </form>

          <div class="terms">
            <p>En créant un compte, vous acceptez nos</p>
            <p><a href="#">Conditions d'utilisation</a> et <a href="#">Politique de confidentialité</a></p>
          </div>

          <div class="login-link">
            <p>Déjà un compte ?</p>
            <ion-button fill="clear" routerLink="/login">
              Se connecter
            </ion-button>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .register-content {
      --background: var(--mlice-bg-light);
    }

    .register-container {
      display: flex;
      flex-direction: column;
      min-height: 100%;
    }

    .header-section {
      background: var(--mlice-gradient-primary);
      padding: var(--mlice-spacing-lg);
      padding-top: calc(var(--mlice-spacing-lg) + env(safe-area-inset-top));
      color: white;
    }

    .back-btn {
      --color: white;
      margin-left: -12px;
      margin-bottom: var(--mlice-spacing-md);
    }

    .header-text h1 {
      font-size: var(--mlice-font-size-xxl);
      font-weight: var(--mlice-font-weight-bold);
      margin: 0 0 var(--mlice-spacing-xs);
    }

    .header-text p {
      font-size: var(--mlice-font-size-body);
      opacity: 0.9;
      margin: 0;
    }

    .form-section {
      background: white;
      border-radius: var(--mlice-radius-xl) var(--mlice-radius-xl) 0 0;
      margin-top: -20px;
      padding: var(--mlice-spacing-xl);
      flex: 1;
    }

    .input-item {
      --background: var(--mlice-bg-light);
      --border-radius: var(--mlice-radius-md);
      --padding-start: var(--mlice-spacing-md);
      margin-bottom: var(--mlice-spacing-md);
    }

    .input-item ion-icon {
      color: var(--mlice-text-muted);
      margin-right: var(--mlice-spacing-sm);
    }

    .password-requirements {
      margin-bottom: var(--mlice-spacing-md);
      padding: var(--mlice-spacing-sm);
    }

    .password-requirements p {
      display: flex;
      align-items: center;
      gap: var(--mlice-spacing-xs);
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: var(--mlice-spacing-xs) 0;
    }

    .password-requirements p.valid {
      color: var(--ion-color-success);
    }

    .password-requirements p ion-icon {
      font-size: 16px;
    }

    .register-btn {
      --background: var(--mlice-gradient-primary);
      --border-radius: var(--mlice-radius-md);
      margin-top: var(--mlice-spacing-md);
      height: 52px;
      font-weight: var(--mlice-font-weight-semibold);
    }

    .terms {
      text-align: center;
      margin-top: var(--mlice-spacing-lg);
    }

    .terms p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: 0;
      line-height: 1.5;
    }

    .terms a {
      color: var(--ion-color-primary);
      text-decoration: none;
    }

    .login-link {
      text-align: center;
      margin-top: var(--mlice-spacing-xl);
    }

    .login-link p {
      color: var(--mlice-text-muted);
      margin-bottom: 0;
    }

    .login-link ion-button {
      --color: var(--ion-color-primary);
      font-weight: var(--mlice-font-weight-semibold);
    }
  `]
})
export class RegisterPage {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  isFormValid(): boolean {
    return (
      this.name.trim().length >= 2 &&
      this.email.includes('@') &&
      this.password.length >= 6 &&
      this.password === this.confirmPassword
    );
  }

  async onRegister(): Promise<void> {
    if (!this.isFormValid()) return;

    const loading = await this.loadingCtrl.create({
      message: 'Création du compte...',
      spinner: 'crescent'
    });
    await loading.present();

    this.authService.register({
      name: this.name.trim(),
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        loading.dismiss();
        this.router.navigate(['/tabs/home']);
      },
      error: async (err) => {
        loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: err.message || 'Erreur lors de l\'inscription',
          duration: 3000,
          color: 'danger',
          position: 'bottom'
        });
        toast.present();
      }
    });
  }
}
