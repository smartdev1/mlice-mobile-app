import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterLink],
  template: `
    <ion-content class="login-content">
      <div class="login-container">
        <div class="logo-section">
          <div class="logo">
            <ion-icon name="heart-circle"></ion-icon>
          </div>
          <h1>M-LICE</h1>
          <p class="tagline">Beauté & Bien-être</p>
        </div>

        <div class="form-section">
          <h2>Connexion</h2>
          
          <form (ngSubmit)="onLogin()">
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

            <ion-button expand="block" type="submit" class="login-btn" [disabled]="!isFormValid()">
              Se connecter
            </ion-button>
          </form>

          <div class="demo-info">
            <p>Demo: demo&#64;mlice.com / password123</p>
          </div>

          <div class="register-link">
            <p>Pas encore de compte ?</p>
            <ion-button fill="clear" routerLink="/register">
              Créer un compte
            </ion-button>
          </div>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .login-content {
      --background: linear-gradient(180deg, #8E44AD 0%, #9B59B6 50%, #F8F9FA 50%);
    }

    .login-container {
      display: flex;
      flex-direction: column;
      min-height: 100%;
      padding: var(--mlice-spacing-lg);
    }

    .logo-section {
      text-align: center;
      padding: var(--mlice-spacing-xxl) 0;
      color: white;
    }

    .logo {
      width: 80px;
      height: 80px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: var(--mlice-radius-xl);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--mlice-spacing-md);
    }

    .logo ion-icon {
      font-size: 48px;
      color: white;
    }

    .logo-section h1 {
      font-size: 32px;
      font-weight: var(--mlice-font-weight-bold);
      margin: 0;
      letter-spacing: 2px;
    }

    .tagline {
      font-size: var(--mlice-font-size-body);
      opacity: 0.9;
      margin-top: var(--mlice-spacing-xs);
    }

    .form-section {
      background: white;
      border-radius: var(--mlice-radius-xl) var(--mlice-radius-xl) 0 0;
      padding: var(--mlice-spacing-xl);
      flex: 1;
      margin: 0 calc(var(--mlice-spacing-lg) * -1);
      margin-bottom: calc(var(--mlice-spacing-lg) * -1);
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
    }

    .form-section h2 {
      font-size: var(--mlice-font-size-xl);
      font-weight: var(--mlice-font-weight-semibold);
      color: var(--mlice-text-primary);
      margin-bottom: var(--mlice-spacing-lg);
      text-align: center;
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

    .login-btn {
      --background: var(--mlice-gradient-primary);
      --border-radius: var(--mlice-radius-md);
      margin-top: var(--mlice-spacing-lg);
      height: 52px;
      font-weight: var(--mlice-font-weight-semibold);
    }

    .demo-info {
      text-align: center;
      margin-top: var(--mlice-spacing-lg);
      padding: var(--mlice-spacing-sm);
      background: rgba(142, 68, 173, 0.05);
      border-radius: var(--mlice-radius-sm);
    }

    .demo-info p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: 0;
    }

    .register-link {
      text-align: center;
      margin-top: var(--mlice-spacing-xl);
    }

    .register-link p {
      color: var(--mlice-text-muted);
      margin-bottom: 0;
    }

    .register-link ion-button {
      --color: var(--ion-color-primary);
      font-weight: var(--mlice-font-weight-semibold);
    }
  `]
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  isFormValid(): boolean {
    return this.email.includes('@') && this.password.length >= 6;
  }

  async onLogin(): Promise<void> {
    if (!this.isFormValid()) return;

    const loading = await this.loadingCtrl.create({
      message: 'Connexion en cours...',
      spinner: 'crescent'
    });
    await loading.present();

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        loading.dismiss();
        this.router.navigate(['/tabs/home']);
      },
      error: async (err) => {
        loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: err.message || 'Erreur de connexion',
          duration: 3000,
          color: 'danger',
          position: 'bottom'
        });
        toast.present();
      }
    });
  }
}
