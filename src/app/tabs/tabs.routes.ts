import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('../pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'journal',
        loadComponent: () =>
          import('../pages/journal/journal.page').then((m) => m.JournalPage),
      },
      {
        path: 'recipes',
        loadComponent: () =>
          import('../pages/recipes/recipes.page').then((m) => m.RecipesPage),
      },
      {
        path: 'challenges',
        loadComponent: () =>
          import('../pages/challenges/challenges.page').then((m) => m.ChallengesPage),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('../pages/profile/profile.page').then((m) => m.ProfilePage),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];
