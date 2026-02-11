import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';
import { CurrencyPipe } from '../../../shared/pipes/currency-pipe';
import { EtudiantService } from '../../../core/services/etudiantService';
import { PaiementService } from '../../../core/services/paiement';
import { DetailEtudiant } from '../../../models/etudiant.model';
import { Paiement as PaiementModel } from '../../../models/paiement.model';

@Component({
  selector: 'app-etudiant-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, Sidebar, CurrencyPipe],
  templateUrl: './etudiant-detail.html',
  styleUrls: ['./etudiant-detail.css']
})
export class EtudiantDetail implements OnInit {
  // Données
  etudiant: DetailEtudiant | null = null;
  paiements: PaiementModel[] = [];

  // États
  isLoading = true;
  isLoadingPaiements = false;
  hasError = false;
  errorMessage = '';

  // ID de l'étudiant
  etudiantId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private etudiantService: EtudiantService,
    private paiementService: PaiementService
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID depuis l'URL
    this.route.params.subscribe(params => {
      this.etudiantId = +params['id'];
      if (this.etudiantId) {
        this.loadEtudiant();
        this.loadPaiements();
      } else {
        this.hasError = true;
        this.errorMessage = 'ID étudiant invalide';
        this.isLoading = false;
      }
    });
  }

  /**
   * Charger les détails de l'étudiant
   */
  loadEtudiant(): void {
    this.isLoading = true;
    this.hasError = false;

    this.etudiantService.getById(this.etudiantId).subscribe({
      next: (data) => {
        console.log('Détails étudiant:', data);
        this.etudiant = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement étudiant:', error);
        this.hasError = true;
        this.errorMessage = 'Impossible de charger les détails de l\'étudiant';
        this.isLoading = false;
      }
    });
  }

  /**
   * Charger les paiements de l'étudiant
   */
  loadPaiements(): void {
    this.isLoadingPaiements = true;

    this.paiementService.getPaiementByEtudiant(this.etudiantId).subscribe({
      next: (data: any) => {
        console.log('Paiements:', data);
        this.paiements = data;
        this.isLoadingPaiements = false;
      },
      error: (error) => {
        console.error('Erreur chargement paiements:', error);
        this.isLoadingPaiements = false;
      }
    });
  }

  /**
   * Retour à la liste
   */
  goBack(): void {
    this.router.navigate(['/admin/etudiants']);
  }

  /**
   * Aller vers le formulaire de paiement
   */
  ajouterPaiement(): void {
    this.router.navigate(['/admin/paiements'], {
      queryParams: { etudiantId: this.etudiantId }
    });
  }

  /**
   * Obtenir la classe CSS pour l'état financier
   */
  getEtatClass(): string {
    if (!this.etudiant) return '';
    return this.etudiant.etatFinancier === 'À jour' ? 'badge-success' : 'badge-danger';
  }

  /**
   * Obtenir l'icône pour l'état financier
   */
  getEtatIcon(): string {
    if (!this.etudiant) return 'fa-question';
    return this.etudiant.etatFinancier === 'À jour' ? 'fa-check-circle' : 'fa-exclamation-triangle';
  }

  /**
   * Calculer le pourcentage payé
   */
  getPourcentagePaye(): number {
    if (!this.etudiant || this.etudiant.montantTotal === 0) return 0;
    return (this.etudiant.totalPaye / this.etudiant.montantTotal) * 100;
  }

  /**
   * Obtenir l'icône du mode de paiement
   */
  getModePaiementIcon(mode: string): string {
    const icons: {[key: string]: string} = {
      'ESPECES': 'fa-money-bill-wave',
      'CHEQUE': 'fa-money-check',
      'VIREMENT': 'fa-university',
      'CARTE': 'fa-credit-card'
    };
    return icons[mode] || 'fa-money-bill';
  }

  /**
   * Obtenir la couleur du mode de paiement
   */
  getModePaiementColor(mode: string): string {
    const colors: {[key: string]: string} = {
      'ESPECES': 'success',
      'CHEQUE': 'primary',
      'VIREMENT': 'info',
      'CARTE': 'warning'
    };
    return colors[mode] || 'secondary';
  }

  /**
   * Calculer le total des paiements
   */
  getTotalPaiements(): number {
    return this.paiements.reduce((sum, p: any) => sum + p.montant, 0);
  }
}
