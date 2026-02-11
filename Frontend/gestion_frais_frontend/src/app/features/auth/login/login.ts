import { Component } from '@angular/core';
import { LoginRequest } from '../../../models/auth.model';
import { Auth } from '../../../core/services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  credentials: LoginRequest = {
    email: '',
    password: ''
  };

  loading = false;
  error = '';

  constructor(
    private authService: Auth,
    private router: Router
  ){ }

  onSubmit(): void {
    this.error = '';

    // Validation
    if (!this.credentials.email || !this.credentials.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        this.loading = false;
        console.log('Connexion réussie:', response);

        // Redirection selon le rôle
        if (response.role === 'ADMIN') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/etudiant/dashboard']);
        }
      },
      error: (error) => {
        this.loading = false;

        console.error('Erreur complète:', error);

        // Gestion des différents types d'erreurs
        if (error.error && error.error.error) {
          this.error = error.error.error;
        } else if (error.error && error.error.message) {
          this.error = error.error.message;
        } else if (error.status === 400) {
          this.error = 'Email ou mot de passe incorrect';
        } else if (error.status === 0) {
          this.error = 'Impossible de contacter le serveur. Vérifiez que le backend est démarré sur http://localhost:8083';
        } else {
          this.error = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }
}
