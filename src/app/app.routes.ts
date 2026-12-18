import { Routes } from '@angular/router';

export const routes: Routes = [
  // Les pages secondaires se chargent à la demande
  { path: '', loadComponent: () => import('./accueil/accueil').then((m) => m.Accueil) },
];
