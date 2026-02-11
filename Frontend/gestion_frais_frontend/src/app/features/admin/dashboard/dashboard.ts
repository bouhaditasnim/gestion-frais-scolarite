import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { StatistiquesGlobales } from '../../../models/statistiques.model';
import { Etudiant } from '../../../models/etudiant.model';
import { forkJoin, Subject, takeUntil } from 'rxjs';
import { StatistiquesService } from '../../../core/services/statistiques';
import { EtudiantService } from '../../../core/services/etudiantService';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {
  statistiques: StatistiquesGlobales | null = null;
  etudiantsEnRetard: Etudiant[] = [];
  loading = true;
  error = '';

  private destroy$ = new Subject<void>();

  // Données calculées
  pourcentageAJour = 0;
  pourcentageEnRetard = 0;
  pourcentageEncaisse = 0;
  tauxRecouvrement = 0;

  constructor(
    private statistiquesService: StatistiquesService,
    private etudiantService: EtudiantService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge toutes les données nécessaires en parallèle
   */
  loadData(): void {
    this.loading = true;
    this.error = '';

    this.statistiquesService.getStatGlobal()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (stats) => {
          this.statistiques = stats;
          this.calculerPourcentages();

          // Charger les étudiants en retard si l'année est active
          if (stats.anneeActive && stats.etudiantsEnRetard > 0) {
            this.loadEtudiantsEnRetard(stats.anneeActive);
          } else {
            this.loading = false;
          }
        },
        error: (err) => {
          console.error('Erreur lors du chargement des statistiques:', err);
          this.error = 'Impossible de charger les données du tableau de bord';
          this.loading = false;
        }
      });
  }

  /**
   * Charge les étudiants en retard
   */
  loadEtudiantsEnRetard(annee: number): void {
    this.etudiantService.getEtudiantRetards(annee)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (etudiants) => {
          // Trier par montant restant décroissant et prendre les 5 premiers
          this.etudiantsEnRetard = etudiants
            .sort((a, b) => b.resteAPayer - a.resteAPayer)
            .slice(0, 5);
          this.loading = false;
        },
        error: (err) => {
          console.error('Erreur lors du chargement des étudiants en retard:', err);
          this.etudiantsEnRetard = [];
          this.loading = false;
        }
      });
  }

  /**
   * Calcule tous les pourcentages nécessaires
   */
  calculerPourcentages(): void {
    if (!this.statistiques) return;

    const { totalEtudiants, etudiantsAJour, etudiantsEnRetard,
            montantTotalAttendu, montantTotalEncaisse } = this.statistiques;

    // Pourcentage d'étudiants à jour
    this.pourcentageAJour = totalEtudiants > 0
      ? Math.round((etudiantsAJour / totalEtudiants) * 100)
      : 0;

    // Pourcentage d'étudiants en retard
    this.pourcentageEnRetard = totalEtudiants > 0
      ? Math.round((etudiantsEnRetard / totalEtudiants) * 100)
      : 0;

    // Pourcentage du montant encaissé
    this.pourcentageEncaisse = montantTotalAttendu > 0
      ? Math.round((montantTotalEncaisse / montantTotalAttendu) * 100)
      : 0;

    // Taux de recouvrement (arrondi à 1 décimale)
    this.tauxRecouvrement = montantTotalAttendu > 0
      ? parseFloat(((montantTotalEncaisse / montantTotalAttendu) * 100).toFixed(1))
      : 0;
  }

  /**
   * Formate un montant en dinars tunisiens
   */
  formatMontant(montant: number): string {
    return new Intl.NumberFormat('fr-TN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(montant) + ' TND';
  }

  /**
   * Formate un nombre avec séparateur de milliers
   */
  formatNombre(nombre: number): string {
    return new Intl.NumberFormat('fr-TN').format(nombre);
  }

  /**
   * Retourne la classe CSS selon le pourcentage
   */
  getProgressBarClass(): string {
    if (this.pourcentageEncaisse >= 80) return 'bg-success';
    if (this.pourcentageEncaisse >= 50) return 'bg-warning';
    return 'bg-danger';
  }

  /**
   * Retourne l'icône selon l'état financier
   */
  getEtatIcon(etat: string): string {
    return etat === 'À jour' ? 'fa-check-circle text-success' : 'fa-exclamation-circle text-danger';
  }

  /**
   * Rafraîchir les données
   */
  refresh(): void {
    this.loadData();
  }
}
