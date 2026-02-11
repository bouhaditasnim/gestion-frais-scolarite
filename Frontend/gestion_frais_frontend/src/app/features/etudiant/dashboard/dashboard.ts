import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { SituationFinanciere } from '../../../models/etudiant.model';
import { User } from '../../../models/auth.model';
import { EtudiantService } from '../../../core/services/etudiantService';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  currentUser: User | null = null;
  situation: SituationFinanciere | null = null;
  loading = true;
  error = '';

  pourcentagePaye = 0;

  constructor(
    private authService: Auth,
    private etudiantService: EtudiantService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.loadSituation();
    }
  }

  loadSituation(): void {
    if (!this.currentUser) return;

    this.loading = true;
    this.error = '';

    this.etudiantService.getMaSituationFinanciere().subscribe({
      next: (data) => {
        this.situation = data;
        this.calculerPourcentage();
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger vos informations';
        this.loading = false;
      }
    });
  }

  calculerPourcentage(): void {
    if (!this.situation) return;

    this.pourcentagePaye = this.situation.montantTotal > 0
      ? Math.round((this.situation.totalPaye / this.situation.montantTotal) * 100)
      : 0;
  }

  formatMontant(montant: number): string {
    return new Intl.NumberFormat('fr-TN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(montant) + ' TND';
  }

  formatDate(date: string | Date): string {
    const d = new Date(date);
    return new Intl.DateTimeFormat('fr-TN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(d);
  }

  getEtatClass(): string {
    if (!this.situation) return '';
    return this.situation.etatFinancier === 'À jour' ? 'badge-success' : 'badge-danger';
  }

  getProgressBarClass(): string {
    if (this.pourcentagePaye >= 80) return 'bg-success';
    if (this.pourcentagePaye >= 50) return 'bg-warning';
    return 'bg-danger';
  }

  refresh(): void {
    this.loadSituation();
  }
}
