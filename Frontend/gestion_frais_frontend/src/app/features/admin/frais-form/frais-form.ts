import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Sidebar} from '../../../shared/components/sidebar/sidebar';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { FraisService } from '../../../core/services/frais';
import { FraisScolarite, FraisRequest } from '../../../models/frais.model';

@Component({
  selector: 'app-frais-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, Sidebar, CurrencyPipe],
  templateUrl: './frais-form.html',
  styleUrls: ['./frais-form.css']
})
export class FraisForm implements OnInit {
  // Données
  fraisList: FraisScolarite[] = [];
  anneesDisponibles: number[] = [];

  // Formulaire
  frais: FraisRequest = {
    annee: new Date().getFullYear(),
    montantTotal: 0
  };

  // États
  isLoading = false;
  isLoadingList = true;
  success = false;
  error = false;
  errorMessage = '';
  successMessage = '';
  editMode = false;
  fraisIdEdit: number | null = null;

  // Pour filtrer les années déjà utilisées
  anneesUtilisees: Set<number> = new Set();

  constructor(private fraisService: FraisService) {}

  ngOnInit(): void {
    this.loadFraisList();
  }

  /**
   * Initialiser les années disponibles (année actuelle -2 à +3)
   */
  initAnneesDisponibles(): void {
    const currentYear = new Date().getFullYear();
    this.anneesDisponibles = [];

    // De -2 à +3 années par rapport à l'année actuelle
    for (let i = -2; i <= 3; i++) {
      const year = currentYear + i;
      // Ne pas ajouter l'année si elle est déjà utilisée (sauf en mode édition)
      if (!this.anneesUtilisees.has(year) || (this.editMode && this.frais.annee === year)) {
        this.anneesDisponibles.push(year);
      }
    }

    // Trier par ordre décroissant
    this.anneesDisponibles.sort((a, b) => b - a);
  }

  /**
   * Charger la liste des frais
   */
  loadFraisList(): void {
    this.isLoadingList = true;
    this.fraisService.getAllFrais().subscribe({
      next: (data) => {
        this.fraisList = data.sort((a, b) => b.annee - a.annee);
        this.anneesUtilisees = new Set(data.map(f => f.annee));
        this.initAnneesDisponibles();
        this.isLoadingList = false;
      },
      error: (error) => {
        console.error('Erreur chargement frais:', error);
        this.showError('Erreur lors du chargement des frais');
        this.isLoadingList = false;
      }
    });
  }

  /**
   * Soumettre le formulaire
   */
  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.error = false;
    this.success = false;

    this.fraisService.save(this.frais).subscribe({
      next: (response) => {
        console.log('Frais enregistré:', response);

        // Message différent selon le mode
        if (this.editMode) {
          this.showSuccess('Frais modifié avec succès !');
          // Mettre à jour l'élément dans la liste
          const index = this.fraisList.findIndex(f => f.id === this.fraisIdEdit);
          if (index !== -1) {
            this.fraisList[index] = { ...response, nombreEtudiants: this.fraisList[index].nombreEtudiants };
          }
        } else {
          this.showSuccess('Frais créé avec succès !');
          // Ajouter à la liste
          this.fraisList.unshift(response);
          this.fraisList.sort((a, b) => b.annee - a.annee);
          this.anneesUtilisees.add(response.annee);
          this.initAnneesDisponibles();
        }

        this.isLoading = false;

        // Réinitialiser après 3 secondes
        setTimeout(() => {
          this.resetForm();
        }, 3000);
      },
      error: (error) => {
        console.error('Erreur enregistrement frais:', error);
        let message = 'Erreur lors de l\'enregistrement';

        if (error.status === 409) {
          message = 'Des frais existent déjà pour cette année';
        } else if (error.status === 400) {
          message = error.error?.message || 'Données invalides';
        } else if (error.status === 500) {
          message = 'Erreur serveur. Veuillez réessayer plus tard.';
        }

        this.showError(message);
        this.isLoading = false;
      }
    });
  }

  /**
   * Valider le formulaire
   */
  validateForm(): boolean {
    // Réinitialiser les messages
    this.error = false;

    if (!this.frais.annee || this.frais.annee < 2020) {
      this.showError('Veuillez sélectionner une année valide (à partir de 2020)');
      return false;
    }

    if (!this.frais.montantTotal || this.frais.montantTotal <= 0) {
      this.showError('Le montant doit être supérieur à 0');
      return false;
    }

    if (this.frais.montantTotal > 100000) {
      this.showError('Le montant ne peut pas dépasser 100 000 DT');
      return false;
    }

    // Vérifier si l'année existe déjà (sauf en mode édition)
    if (!this.editMode) {
      const existant = this.fraisList.find(f => f.annee === this.frais.annee);
      if (existant) {
        this.showError(`Des frais existent déjà pour l'année ${this.frais.annee}`);
        return false;
      }
    }

    return true;
  }

  /**
   * Éditer un frais
   */
  editFrais(frais: FraisScolarite): void {
    this.frais = {
      annee: frais.annee,
      montantTotal: frais.montantTotal
    };
    this.editMode = true;
    this.fraisIdEdit = frais.id;

    // Recharger les années disponibles
    this.initAnneesDisponibles();

    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Supprimer un frais
   */
  deleteFrais(frais: FraisScolarite): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer les frais de l'année ${frais.annee}?`)) {
      this.fraisService.deleteFrais(frais.id).subscribe({
        next: () => {
          // Retirer de la liste
          this.fraisList = this.fraisList.filter(f => f.id !== frais.id);
          this.anneesUtilisees.delete(frais.annee);
          this.initAnneesDisponibles();
          this.showSuccess('Frais supprimé avec succès !');
        },
        error: (error) => {
          console.error('Erreur suppression:', error);
          this.showError('Erreur lors de la suppression');
        }
      });
    }
  }

  /**
   * Réinitialiser le formulaire
   */
  resetForm(): void {
    this.frais = {
      annee: new Date().getFullYear(),
      montantTotal: 0
    };
    this.editMode = false;
    this.fraisIdEdit = null;
    this.success = false;
    this.error = false;

    // Recharger les années disponibles
    this.initAnneesDisponibles();
  }

  /**
   * Afficher message succès
   */
  showSuccess(message: string): void {
    this.success = true;
    this.successMessage = message;
    this.error = false;

    // Masquer après 5 secondes
    setTimeout(() => {
      this.success = false;
    }, 5000);
  }

  /**
   * Afficher message erreur
   */
  showError(message: string): void {
    this.error = true;
    this.errorMessage = message;
    this.success = false;

    // Masquer après 5 secondes
    setTimeout(() => {
      this.error = false;
    }, 5000);
  }

  /**
   * Obtenir la classe de badge selon l'année
   */
  getYearBadgeClass(annee: number): string {
    const currentYear = new Date().getFullYear();
    if (annee === currentYear) return 'badge bg-success';
    if (annee > currentYear) return 'badge bg-info';
    return 'badge bg-secondary';
  }

  /**
   * Vérifier si l'année est en cours
   */
  isCurrentYear(annee: number): boolean {
    return annee === new Date().getFullYear();
  }

  /**
   * Vérifier si on peut supprimer (pas d'étudiants associés)
   */
  canDelete(frais: FraisScolarite): boolean {
    // On ne peut pas supprimer si des étudiants sont associés
    return (frais.nombreEtudiants || 0) === 0;
  }

  /**
   * Formater l'affichage de l'année
   */
  formatYear(annee: number): string {
    return `${annee} - ${annee + 1}`;
  }
}
