import { Routes } from '@angular/router';
import { authGuard, publicGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public routes
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login.page').then(m => m.LoginPage),
    canActivate: [publicGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register.page').then(m => m.RegisterPage),
    canActivate: [publicGuard]
  },
  
  // Protected routes with tabs
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.routes),
    canActivate: [authGuard]
  },
  
  // Protected standalone routes
  {
    path: 'statistics',
    loadComponent: () => import('./pages/statistics/statistics.page').then(m => m.StatisticsPage),
    canActivate: [authGuard]
  },
  {
    path: 'fasting',
    loadComponent: () => import('./pages/fasting/fasting.page').then(m => m.FastingPage),
    canActivate: [authGuard]
  },
  {
    path: 'shopping-list',
    loadComponent: () => import('./pages/shopping-list/shopping-list.page').then(m => m.ShoppingListPage),
    canActivate: [authGuard]
  },
  {
    path: 'premium',
    loadComponent: () => import('./pages/premium/premium.page').then(m => m.PremiumPage),
    canActivate: [authGuard]
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then(m => m.SettingsPage),
    canActivate: [authGuard]
  },
  
  // Default redirect
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  
  // Wildcard
  {
    path: '**',
    redirectTo: 'login'
  }
];
