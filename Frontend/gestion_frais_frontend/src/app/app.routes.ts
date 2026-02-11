import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { etudiantGuard } from './core/guards/etudiant-guard';

export const routes: Routes = [
  /**
   * route par defaut
   */
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  /**
   * page de login publique
   */
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },

  /**
   * route admin (protégées par authGuard + adminGuard)
   */
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    children: [
      /**
       * redirection par defaut
       */
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      /**
       * vers le dashboard
       */
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.Dashboard)
      },

      /**
       * vers la listes des etudiants
       */
      {
        path: 'etudiants',
        loadComponent: () => import('./features/admin/etudiant-list/etudiant-list').then(m => m.EtudiantList)
      },

      /**
       * vers les details d'un etudiant
       */
      {
        path: 'etudiants/:id',
        loadComponent: () => import('./features/admin/etudiant-detail/etudiant-detail').then(m => m.EtudiantDetail)
      },

      /**
       * vers la gestion des paiements
       */
      {
        path: 'paiements',
        loadComponent: () => import('./features/admin/paiement-form/paiement-form').then(m => m.PaiementForm)
      },

      /**
       * vers la gestion des frais
       */
      {
        path: 'frais',
        loadComponent: () => import('./features/admin/frais-form/frais-form').then(m => m.FraisForm)
      },

      /**
       * vers les statistiques
       */
      {
        path: 'statistiques',
        loadComponent: () => import('./features/admin/statistiques/statistiques').then(m => m.Statistiques)
      },
    ]
  },

  /**
   * route etudiant (Protégées par authGuard + etudiantGuard)
   */
  {
    path: 'etudiant',
    canActivate: [authGuard, etudiantGuard],
    children: [
      /**
       * par defaut
       */
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      /**
       * vers le dashboard
       */
      {
        path: 'dashboard',
        loadComponent: () => import('./features/etudiant/dashboard/dashboard').then(m => m.Dashboard)
      },
    ]
  },

  /**
   * page non trouvée route 404
   */
  {
    path: '**',
    redirectTo: '/login'
  }
];
