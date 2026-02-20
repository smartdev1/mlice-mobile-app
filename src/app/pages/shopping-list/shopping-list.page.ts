import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { ShoppingService } from '../../core/services';
import { ShoppingItem } from '../../core/models';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/profile"></ion-back-button>
        </ion-buttons>
        <ion-title>Liste de courses</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="openMenu()">
            <ion-icon name="ellipsis-vertical"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="shopping-container">
        <!-- Add Item -->
        <div class="add-item-section">
          <ion-item class="add-input" lines="none">
            <ion-input
              [(ngModel)]="newItemName"
              placeholder="Ajouter un article..."
              (keyup.enter)="addItem()"
            ></ion-input>
            <ion-button slot="end" fill="clear" (click)="addItem()" [disabled]="!newItemName.trim()">
              <ion-icon name="add-circle" color="primary"></ion-icon>
            </ion-button>
          </ion-item>
        </div>

        <!-- Stats -->
        <div class="stats-bar" *ngIf="items.length > 0">
          <span>{{ getCheckedCount() }} / {{ items.length }} articles</span>
          <ion-button fill="clear" size="small" *ngIf="getCheckedCount() > 0" (click)="clearChecked()">
            Supprimer cochés
          </ion-button>
        </div>

        <!-- Items List -->
        <ion-list *ngIf="items.length > 0">
          <ion-item-sliding *ngFor="let item of items">
            <ion-item [class.checked]="item.checked" lines="none">
              <ion-checkbox 
                slot="start" 
                [checked]="item.checked"
                (ionChange)="toggleItem(item)"
              ></ion-checkbox>
              <ion-label [class.strike]="item.checked">
                {{ item.name }}
                <p *ngIf="item.quantity">{{ item.quantity }} {{ item.unit }}</p>
              </ion-label>
            </ion-item>
            <ion-item-options side="end">
              <ion-item-option color="danger" (click)="deleteItem(item)">
                <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
              </ion-item-option>
            </ion-item-options>
          </ion-item-sliding>
        </ion-list>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="items.length === 0">
          <ion-icon name="cart-outline"></ion-icon>
          <h3>Liste vide</h3>
          <p>Ajoutez des articles à votre liste de courses</p>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .shopping-container {
      padding-bottom: var(--mlice-spacing-xl);
    }

    .add-item-section {
      padding: var(--mlice-spacing-md);
      background: var(--mlice-bg-card);
    }

    .add-input {
      --background: var(--mlice-bg-light);
      --border-radius: var(--mlice-radius-md);
    }

    .stats-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--mlice-spacing-sm) var(--mlice-spacing-md);
      background: var(--mlice-bg-light);
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    ion-list {
      background: transparent;
      padding: var(--mlice-spacing-sm) var(--mlice-spacing-md);
    }

    ion-item {
      --background: var(--mlice-bg-card);
      --border-radius: var(--mlice-radius-md);
      margin-bottom: var(--mlice-spacing-sm);
      transition: opacity 0.3s ease;
    }

    ion-item.checked {
      opacity: 0.6;
    }

    ion-label.strike {
      text-decoration: line-through;
      color: var(--mlice-text-muted);
    }

    ion-label p {
      font-size: var(--mlice-font-size-sm);
      color: var(--mlice-text-muted);
    }

    .empty-state {
      text-align: center;
      padding: var(--mlice-spacing-xxl);
      color: var(--mlice-text-muted);
    }

    .empty-state ion-icon {
      font-size: 80px;
      margin-bottom: var(--mlice-spacing-md);
      opacity: 0.5;
    }

    .empty-state h3 {
      font-size: var(--mlice-font-size-lg);
      margin-bottom: var(--mlice-spacing-xs);
      color: var(--mlice-text-primary);
    }
  `]
})
export class ShoppingListPage implements OnInit {
  items: ShoppingItem[] = [];
  newItemName = '';

  constructor(
    private shoppingService: ShoppingService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.shoppingService.items$.subscribe(items => {
      this.items = items;
    });
  }

  addItem(): void {
    if (!this.newItemName.trim()) return;

    this.shoppingService.addItem(this.newItemName.trim()).subscribe(() => {
      this.newItemName = '';
    });
  }

  toggleItem(item: ShoppingItem): void {
    this.shoppingService.toggleItem(item.id).subscribe();
  }

  async deleteItem(item: ShoppingItem): Promise<void> {
    this.shoppingService.removeItem(item.id).subscribe();
  }

  getCheckedCount(): number {
    return this.items.filter(i => i.checked).length;
  }

  async clearChecked(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Supprimer les articles cochés ?',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Supprimer',
          role: 'destructive',
          handler: () => {
            this.shoppingService.clearChecked().subscribe();
          }
        }
      ]
    });
    await alert.present();
  }

  async openMenu(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Options',
      buttons: [
        {
          text: 'Supprimer les cochés',
          handler: () => this.clearChecked()
        },
        {
          text: 'Tout supprimer',
          role: 'destructive',
          handler: async () => {
            const confirm = await this.alertCtrl.create({
              header: 'Tout supprimer ?',
              message: 'Cette action est irréversible.',
              buttons: [
                { text: 'Annuler', role: 'cancel' },
                {
                  text: 'Supprimer',
                  role: 'destructive',
                  handler: () => {
                    this.shoppingService.clearAll().subscribe();
                  }
                }
              ]
            });
            confirm.present();
          }
        },
        { text: 'Annuler', role: 'cancel' }
      ]
    });
    await alert.present();
  }
}
