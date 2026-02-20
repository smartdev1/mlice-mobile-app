import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { UserService, AuthService } from '../../core/services';
import { User } from '../../core/models';

@Component({
  selector: 'app-premium',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/home"></ion-back-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="premium-container">
        <!-- Hero Section -->
        <div class="hero-section">
          <div class="hero-icon">
            <ion-icon name="star"></ion-icon>
          </div>
          <h1>M-LICE Premium</h1>
          <p>Débloquez tout le potentiel de votre parcours bien-être</p>
        </div>

        <!-- Already Premium -->
        <div class="already-premium" *ngIf="user?.isPremium">
          <ion-icon name="checkmark-circle" color="success"></ion-icon>
          <h2>Vous êtes Premium !</h2>
          <p>Merci pour votre confiance. Profitez de toutes les fonctionnalités.</p>
        </div>

        <!-- Features -->
        <div class="features-section" *ngIf="!user?.isPremium">
          <h2>Avantages Premium</h2>
          
          <div class="feature-card">
            <div class="feature-icon">
              <ion-icon name="restaurant"></ion-icon>
            </div>
            <div class="feature-content">
              <h3>Toutes les recettes</h3>
              <p>Accédez à plus de 100 recettes exclusives créées par des nutritionnistes</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <ion-icon name="trophy"></ion-icon>
            </div>
            <div class="feature-content">
              <h3>Challenges exclusifs</h3>
              <p>Participez à des défis avancés pour atteindre vos objectifs plus rapidement</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <ion-icon name="stats-chart"></ion-icon>
            </div>
            <div class="feature-content">
              <h3>Statistiques avancées</h3>
              <p>Analyses détaillées et rapports personnalisés de votre progression</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <ion-icon name="calendar"></ion-icon>
            </div>
            <div class="feature-content">
              <h3>Plans de repas</h3>
              <p>Planification automatique de vos repas selon vos objectifs</p>
            </div>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <ion-icon name="notifications-off"></ion-icon>
            </div>
            <div class="feature-content">
              <h3>Sans publicité</h3>
              <p>Une expérience fluide et sans interruption</p>
            </div>
          </div>
        </div>

        <!-- Pricing -->
        <div class="pricing-section" *ngIf="!user?.isPremium">
          <div class="price-card">
            <span class="price-label">Par mois</span>
            <span class="price-value">4,99€</span>
            <span class="price-period">/mois</span>
          </div>
          
          <ion-button expand="block" class="upgrade-btn" (click)="upgradePremium()">
            <ion-icon name="star" slot="start"></ion-icon>
            Passer Premium maintenant
          </ion-button>

          <p class="terms">
            Annulation possible à tout moment. 
            <a href="#">Conditions d'utilisation</a>
          </p>
        </div>

        <!-- Guarantee -->
        <div class="guarantee-section" *ngIf="!user?.isPremium">
          <ion-icon name="shield-checkmark"></ion-icon>
          <span>Garantie satisfait ou remboursé 14 jours</span>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .premium-container {
      min-height: 100%;
    }

    .hero-section {
      background: var(--mlice-gradient-premium);
      color: white;
      text-align: center;
      padding: var(--mlice-spacing-xxl) var(--mlice-spacing-lg);
      padding-top: 0;
    }

    .hero-icon {
      width: 80px;
      height: 80px;
      border-radius: var(--mlice-radius-xl);
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto var(--mlice-spacing-lg);
    }

    .hero-icon ion-icon {
      font-size: 40px;
      color: var(--ion-color-warning);
    }

    .hero-section h1 {
      font-size: var(--mlice-font-size-xxl);
      font-weight: var(--mlice-font-weight-bold);
      margin: 0 0 var(--mlice-spacing-sm);
    }

    .hero-section p {
      font-size: var(--mlice-font-size-body);
      opacity: 0.9;
      margin: 0;
    }

    .already-premium {
      text-align: center;
      padding: var(--mlice-spacing-xxl);
    }

    .already-premium ion-icon {
      font-size: 80px;
    }

    .already-premium h2 {
      margin: var(--mlice-spacing-md) 0 var(--mlice-spacing-sm);
    }

    .already-premium p {
      color: var(--mlice-text-muted);
    }

    .features-section {
      padding: var(--mlice-spacing-lg);
    }

    .features-section h2 {
      font-size: var(--mlice-font-size-lg);
      font-weight: var(--mlice-font-weight-semibold);
      margin-bottom: var(--mlice-spacing-lg);
      text-align: center;
    }

    .feature-card {
      display: flex;
      gap: var(--mlice-spacing-md);
      padding: var(--mlice-spacing-md);
      background: var(--mlice-bg-card);
      border-radius: var(--mlice-radius-lg);
      margin-bottom: var(--mlice-spacing-md);
      box-shadow: var(--mlice-shadow-sm);
    }

    .feature-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--mlice-radius-md);
      background: rgba(142, 68, 173, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .feature-icon ion-icon {
      font-size: 24px;
      color: var(--ion-color-primary);
    }

    .feature-content h3 {
      font-size: var(--mlice-font-size-body);
      font-weight: var(--mlice-font-weight-semibold);
      margin: 0 0 4px;
    }

    .feature-content p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin: 0;
      line-height: 1.4;
    }

    .pricing-section {
      padding: var(--mlice-spacing-lg);
      text-align: center;
    }

    .price-card {
      background: var(--mlice-bg-card);
      border-radius: var(--mlice-radius-lg);
      padding: var(--mlice-spacing-xl);
      margin-bottom: var(--mlice-spacing-lg);
      box-shadow: var(--mlice-shadow-card);
    }

    .price-label {
      display: block;
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .price-value {
      display: inline;
      font-size: 48px;
      font-weight: var(--mlice-font-weight-bold);
      color: var(--ion-color-primary);
    }

    .price-period {
      font-size: var(--mlice-font-size-body);
      color: var(--mlice-text-muted);
    }

    .upgrade-btn {
      --background: var(--mlice-gradient-primary);
      height: 56px;
      font-size: var(--mlice-font-size-md);
      --box-shadow: 0 4px 20px rgba(142, 68, 173, 0.4);
    }

    .terms {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
      margin-top: var(--mlice-spacing-md);
    }

    .terms a {
      color: var(--ion-color-primary);
    }

    .guarantee-section {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--mlice-spacing-sm);
      padding: var(--mlice-spacing-lg);
      background: rgba(39, 174, 96, 0.1);
      color: var(--ion-color-success);
      font-size: var(--mlice-font-size-sm);
      font-weight: var(--mlice-font-weight-medium);
    }
  `]
})
export class PremiumPage implements OnInit {
  user: User | null = null;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.user = user;
    });
  }

  async upgradePremium(): Promise<void> {
    const loading = await this.loadingCtrl.create({
      message: 'Traitement en cours...',
      spinner: 'crescent'
    });
    await loading.present();

    this.userService.upgradeToPremium().subscribe({
      next: async () => {
        loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Bienvenue dans Premium ! 🎉',
          duration: 3000,
          color: 'success'
        });
        toast.present();
        this.router.navigate(['/tabs/home']);
      },
      error: async (err) => {
        loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: err.message || 'Erreur lors de la mise à niveau',
          duration: 3000,
          color: 'danger'
        });
        toast.present();
      }
    });
  }
}
