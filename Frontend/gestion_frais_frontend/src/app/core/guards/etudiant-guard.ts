import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const etudiantGuard: CanActivateFn = (route:ActivatedRouteSnapshot, state:RouterStateSnapshot) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const currentUser = authService.getCurrentUser();

  if(currentUser && currentUser.role === 'ETUDIANT'){
    console.log('EtudiantGuard: Utilisateur est ETUDIANT, accès autorisé');
    return true;
  }

  console.warn('EtudiantGuard: Accès refusé - Rôle insuffisant');

  if (currentUser && currentUser.role === 'ADMIN') {
    // C'est un admin → Rediriger vers son dashboard
    console.log('Redirection vers dashboard admin');
    router.navigate(['/admin/dashboard']);
  } else {
    // Pas connecté ou rôle invalide → Rediriger vers login
    console.log('Redirection vers login');
    router.navigate(['/login']);
  }

  return false;
};
