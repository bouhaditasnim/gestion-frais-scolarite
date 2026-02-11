import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const currentUser = authService.getCurrentUser();

  if(currentUser && currentUser.role === 'ADMIN'){
    console.log('AdminGuard: Utilisateur est ADMIN, accès autorisé');
    return true
  }

  console.warn('AdminGuard: Accès refusé - Rôle insuffisant');

  if(currentUser && currentUser.role === 'ETUDIANT'){
    console.log('Redirection vers dashboard étudiant');
    router.navigate(['/etudiant/dashboard'])
  }else{
    console.log('Redirection vers login');
    router.navigate(['/login']);
  }

  return false;
};
