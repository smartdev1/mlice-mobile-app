import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Food } from '../models';
import { MOCK_FOODS, BARCODE_PRODUCTS } from '../../mock-data';

@Injectable({
  providedIn: 'root'
})
export class BarcodeService {
  
  constructor() {}

  scanBarcode(): Observable<string> {
    // Mock barcode scanning - returns a random barcode from our mock data
    const barcodes = Object.keys(BARCODE_PRODUCTS);
    const randomBarcode = barcodes[Math.floor(Math.random() * barcodes.length)];
    
    return of(randomBarcode).pipe(delay(1500)); // Simulate scanning delay
  }

  getProductByBarcode(barcode: string): Observable<Food> {
    const product = BARCODE_PRODUCTS[barcode];
    
    if (product) {
      return of(product).pipe(delay(500));
    }

    // Search in all foods
    const food = MOCK_FOODS.find(f => f.barcode === barcode);
    
    if (food) {
      return of(food).pipe(delay(500));
    }

    return throwError(() => new Error('Produit non trouvé'));
  }

  // Mock function that simulates camera scanning
  // In real app, this would use Capacitor Barcode Scanner plugin
  async startScanner(): Promise<string | null> {
    // Simulate camera opening and scanning
    return new Promise((resolve) => {
      setTimeout(() => {
        const barcodes = Object.keys(BARCODE_PRODUCTS);
        const randomBarcode = barcodes[Math.floor(Math.random() * barcodes.length)];
        resolve(randomBarcode);
      }, 2000);
    });
  }

  // Search food by name or brand
  searchFoods(query: string): Observable<Food[]> {
    const lowercaseQuery = query.toLowerCase();
    
    const results = MOCK_FOODS.filter(food => 
      food.name.toLowerCase().includes(lowercaseQuery) ||
      food.brand?.toLowerCase().includes(lowercaseQuery) ||
      food.category?.toLowerCase().includes(lowercaseQuery)
    );

    return of(results).pipe(delay(300));
  }

  getAllFoods(): Observable<Food[]> {
    return of(MOCK_FOODS).pipe(delay(200));
  }

  getFoodById(id: string): Observable<Food | undefined> {
    return of(MOCK_FOODS.find(f => f.id === id)).pipe(delay(200));
  }

  getFoodsByCategory(category: string): Observable<Food[]> {
    return of(MOCK_FOODS.filter(f => f.category === category)).pipe(delay(200));
  }
}
