import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { EtudiantService } from '../../../core/services/etudiantService';
import { Etudiant } from '../../../models/etudiant.model';

@Component({
  selector: 'app-etudiant-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, Sidebar, CurrencyPipe],
  templateUrl: './etudiant-list.html',
  styleUrls: ['./etudiant-list.css']
})
export class EtudiantList implements OnInit {
  // Données
  etudiants: Etudiant[] = [];
  etudiantsFiltres: Etudiant[] = [];

  // Filtres
  searchQuery = '';
  selectedAnnee: number | null = null;
  selectedEtat: string = 'tous';

  // États
  isLoading = true;
  hasError = false;
  errorMessage = '';

  // Liste des années disponibles
  anneesDisponibles: number[] = [];

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.loadEtudiants();
  }

  /**
   * Charger tous les étudiants
   */
  loadEtudiants(): void {
    this.isLoading = true;
    this.hasError = false;

    // ✅ Utilise getListeDesEtudiants() du service
    this.etudiantService.getListeDesEtudiants().subscribe({
      next: (data) => {
        console.log('Étudiants chargés:', data);
        this.etudiants = data;
        this.etudiantsFiltres = data;
        this.extractAnneesDisponibles();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement étudiants:', error);
        this.hasError = true;
        this.errorMessage = 'Impossible de charger les étudiants';
        this.isLoading = false;
      }
    });
  }

  /**
   * Extraire les années disponibles depuis les étudiants
   */
  extractAnneesDisponibles(): void {
    const anneesSet = new Set(this.etudiants.map(e => e.annee));
    this.anneesDisponibles = Array.from(anneesSet).sort((a, b) => b - a);
    console.log('Années disponibles:', this.anneesDisponibles);
  }

  /**
   * Rechercher les étudiants
   */
  search(): void {
    const query = this.searchQuery.trim();

    if (!query) {
      // Si vide, recharger tous les étudiants
      this.loadEtudiants();
      return;
    }

    this.isLoading = true;

    // ✅ Utilise search(query) du service
    this.etudiantService.search(query).subscribe({
      next: (data) => {
        console.log('Résultats recherche:', data);
        this.etudiants = data;
        this.etudiantsFiltres = data;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur recherche:', error);
        this.hasError = true;
        this.errorMessage = 'Erreur lors de la recherche';
        this.isLoading = false;
      }
    });
  }

  /**
   * Gérer le changement de filtre année
   */
  onAnneeChange(): void {
    if (this.selectedAnnee === null) {
      // Si "Toutes les années", recharger tout
      this.loadEtudiants();
    } else {
      // ✅ Utilise filtrerEtudiantsByAnnée() du service
      this.isLoading = true;
      this.etudiantService.filtrerEtudiantsByAnnée(this.selectedAnnee).subscribe({
        next: (data: any) => {
          console.log('Étudiants filtrés par année:', data);
          this.etudiants = data;
          this.etudiantsFiltres = data;
          this.applyEtatFilter();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur filtre année:', error);
          this.isLoading = false;
        }
      });
    }
  }

  /**
   * Appliquer le filtre d'état (côté client)
   */
  applyEtatFilter(): void {
    if (this.selectedEtat === 'tous') {
      this.etudiantsFiltres = this.etudiants;
    } else {
      this.etudiantsFiltres = this.etudiants.filter(
        e => e.etatFinancier === this.selectedEtat
      );
    }
    console.log('Après filtre état:', this.etudiantsFiltres.length);
  }

  /**
   * Appliquer tous les filtres (appelé après recherche)
   */
  applyFilters(): void {
    this.etudiantsFiltres = this.etudiants;

    // Filtre par état (côté client)
    if (this.selectedEtat !== 'tous') {
      this.etudiantsFiltres = this.etudiantsFiltres.filter(
        e => e.etatFinancier === this.selectedEtat
      );
    }

    console.log('Étudiants après filtres:', this.etudiantsFiltres.length);
  }

  /**
   * Réinitialiser les filtres
   */
  resetFilters(): void {
    this.searchQuery = '';
    this.selectedAnnee = null;
    this.selectedEtat = 'tous';
    this.loadEtudiants();
  }

  /**
   * Obtenir la classe CSS pour l'état financier
   */
  getEtatClass(etat: string): string {
    return etat === 'À jour' ? 'badge-success' : 'badge-danger';
  }

  /**
   * Obtenir l'icône pour l'état financier
   */
  getEtatIcon(etat: string): string {
    return etat === 'À jour' ? 'fa-check-circle' : 'fa-exclamation-triangle';
  }

  /**
   * Calculer le pourcentage payé
   */
  getPourcentagePaye(etudiant: Etudiant): number {
    if (etudiant.montantTotal === 0) return 0;
    return (etudiant.totalPaye / etudiant.montantTotal) * 100;
  }
}
