import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { ShoppingItem } from '../models';

const STORAGE_KEY = 'mlice_shopping_list';

@Injectable({
  providedIn: 'root'
})
export class ShoppingService {
  private itemsSubject = new BehaviorSubject<ShoppingItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor() {
    this.loadItems();
  }

  private loadItems(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const items = JSON.parse(stored) as ShoppingItem[];
        // Restore dates
        const restored = items.map(item => ({
          ...item,
          createdAt: new Date(item.createdAt)
        }));
        this.itemsSubject.next(restored);
      } catch {
        this.itemsSubject.next([]);
      }
    }
  }

  private saveItems(items: ShoppingItem[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  getItems(): Observable<ShoppingItem[]> {
    return of(this.itemsSubject.getValue()).pipe(delay(200));
  }

  addItem(name: string, quantity?: number, unit?: string, category?: string): Observable<ShoppingItem> {
    const newItem: ShoppingItem = {
      id: this.generateId(),
      name,
      quantity,
      unit,
      category,
      checked: false,
      createdAt: new Date()
    };

    const items = [...this.itemsSubject.getValue(), newItem];
    this.saveItems(items);

    return of(newItem).pipe(delay(200));
  }

  removeItem(id: string): Observable<void> {
    const items = this.itemsSubject.getValue().filter(item => item.id !== id);
    this.saveItems(items);
    return of(undefined).pipe(delay(200));
  }

  toggleItem(id: string): Observable<ShoppingItem | undefined> {
    const items = this.itemsSubject.getValue();
    const index = items.findIndex(item => item.id === id);
    
    if (index === -1) {
      return of(undefined);
    }

    const updatedItem: ShoppingItem = {
      ...items[index],
      checked: !items[index].checked
    };

    items[index] = updatedItem;
    this.saveItems(items);

    return of(updatedItem).pipe(delay(200));
  }

  updateItem(id: string, updates: Partial<ShoppingItem>): Observable<ShoppingItem | undefined> {
    const items = this.itemsSubject.getValue();
    const index = items.findIndex(item => item.id === id);
    
    if (index === -1) {
      return of(undefined);
    }

    const updatedItem: ShoppingItem = {
      ...items[index],
      ...updates
    };

    items[index] = updatedItem;
    this.saveItems(items);

    return of(updatedItem).pipe(delay(200));
  }

  clearChecked(): Observable<void> {
    const items = this.itemsSubject.getValue().filter(item => !item.checked);
    this.saveItems(items);
    return of(undefined).pipe(delay(200));
  }

  clearAll(): Observable<void> {
    this.saveItems([]);
    return of(undefined).pipe(delay(200));
  }

  getCheckedCount(): number {
    return this.itemsSubject.getValue().filter(item => item.checked).length;
  }

  getTotalCount(): number {
    return this.itemsSubject.getValue().length;
  }

  private generateId(): string {
    return 'shop_' + Math.random().toString(36).substring(2, 9);
  }
}
