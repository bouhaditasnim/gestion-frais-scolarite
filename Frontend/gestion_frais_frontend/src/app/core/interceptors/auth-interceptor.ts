import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const router = inject(Router);
/**
 * ajouter le token aux requetes
 */
  const token = authService.getToken();

  let authReq = req;
  if(token && !req.url.includes('/api/auth/login')){
    authReq = req.clone({
      setHeaders:{
        Authorization:`Bearer ${token}`
      }
    });
    console.log('Token JWT ajouté à la requete:', req.url);

  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('Erreur HTTP:', error);

      // Erreur 401 : Non autorisé (Token invalide ou expiré)
      if (error.status === 401) {
        console.warn('Erreur 401 : Token invalide ou expiré');

        // Déconnecter l'utilisateur
        authService.logout();

        // Afficher un message
        alert('Votre session a expiré. Veuillez vous reconnecter.');

        // Rediriger vers login
        router.navigate(['/login']);
      }

      // Erreur 403 : Interdit (Pas les droits suffisants)
      if (error.status === 403) {
        console.warn('Erreur 403 : Accès interdit');
        alert('Vous n\'avez pas les droits pour accéder à cette ressource.');
      }

      // Erreur 404 : Ressource non trouvée
      if (error.status === 404) {
        console.warn('Erreur 404 : Ressource non trouvée');
      }

      // Erreur 500 : Erreur serveur
      if (error.status === 500) {
        console.error('Erreur 500 : Erreur interne du serveur');
        alert('Une erreur est survenue sur le serveur. Veuillez réessayer plus tard.');
      }

      // Erreur 0 : Pas de connexion au serveur
      if (error.status === 0) {
        console.error('Erreur réseau : Impossible de contacter le serveur');
        alert('Impossible de contacter le serveur. Vérifiez votre connexion internet.');
      }

      // Retourner l'erreur pour que le service puisse la gérer aussi
      return throwError(() => error);
    })
  );
};
