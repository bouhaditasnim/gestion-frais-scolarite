import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route:ActivatedRouteSnapshot, state:RouterStateSnapshot) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if(authService.isAuthenticated()){
    console.log('AuthGuard: Utilisateur connecté, accès autorisé');
    return true;
  }

  console.warn('AuthGuard: Utilisateur non connecté, redirection vers /login');

  router.navigate(['/login'],{queryParams: {returnUrl:state.url}});
  return false;
};
