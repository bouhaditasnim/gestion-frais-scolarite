import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StatistiquesGlobales, StatistiquesAnnee } from '../../../models/statistiques.model';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { StatistiquesService } from '../../../core/services/statistiques';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

Chart.register(...registerables);

@Component({
  selector: 'app-statistiques',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, Sidebar],
  templateUrl: './statistiques.html',
  styleUrl: './statistiques.css'
})
export class Statistiques implements OnInit {
  @ViewChild('chartEtudiants') chartEtudiantsRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('chartMontants') chartMontantsRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('chartEvolution') chartEvolutionRef!: ElementRef<HTMLCanvasElement>;

  statistiquesGlobales: StatistiquesGlobales | null = null;
  statistiquesAnnees: StatistiquesAnnee[] = [];
  anneeSelectionnee: number | null = null;
  statistiqueAnnee: StatistiquesAnnee | null = null;

  loading = true;
  error = '';

  private chartEtudiants: Chart | null = null;
  private chartMontants: Chart | null = null;
  private chartEvolution: Chart | null = null;

  constructor(private statistiquesService: StatistiquesService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.error = '';

    // Charger les statistiques globales
    this.statistiquesService.getStatGlobal().subscribe({
      next: (stats) => {
        this.statistiquesGlobales = stats;
        this.anneeSelectionnee = stats.anneeActive;

        // Charger toutes les statistiques des années
        this.loadStatistiquesAnnees();
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger les statistiques';
        this.loading = false;
      }
    });
  }

  loadStatistiquesAnnees(): void {
    this.statistiquesService.getStatToutesAnnees().subscribe({
      next: (stats) => {
        this.statistiquesAnnees = stats.sort((a, b) => a.annee - b.annee);

        // Charger les stats de l'année sélectionnée
        if (this.anneeSelectionnee) {
          this.loadStatistiqueAnnee(this.anneeSelectionnee);
        }

        this.loading = false;

        // Créer les graphiques après un court délai pour s'assurer que le DOM est prêt
        setTimeout(() => this.creerGraphiques(), 100);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.loading = false;
      }
    });
  }

  loadStatistiqueAnnee(annee: number): void {
    this.statistiquesService.getStatByAnnee(annee).subscribe({
      next: (stat) => {
        this.statistiqueAnnee = stat;
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }

  onAnneeChange(): void {
    if (this.anneeSelectionnee) {
      this.loadStatistiqueAnnee(this.anneeSelectionnee);
    }
  }

  creerGraphiques(): void {
    this.creerGraphiqueEtudiants();
    this.creerGraphiqueMontants();
    this.creerGraphiqueEvolution();
  }

  creerGraphiqueEtudiants(): void {
    if (this.chartEtudiants) {
      this.chartEtudiants.destroy();
    }

    if (!this.statistiquesGlobales || !this.chartEtudiantsRef) return;

    const ctx = this.chartEtudiantsRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: ['À jour', 'En retard'],
        datasets: [{
          data: [
            this.statistiquesGlobales.etudiantsAJour,
            this.statistiquesGlobales.etudiantsEnRetard
          ],
          backgroundColor: ['#06d6a0', '#f5576c'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              font: { size: 12, weight: 600 }
            }
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const label = context.label || '';
                const value = context.parsed;
                const total = this.statistiquesGlobales!.totalEtudiants;
                const percentage = ((value / total) * 100).toFixed(1);
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        }
      }
    };

    this.chartEtudiants = new Chart(ctx, config);
  }

  creerGraphiqueMontants(): void {
    if (this.chartMontants) {
      this.chartMontants.destroy();
    }

    if (!this.statistiquesGlobales || !this.chartMontantsRef) return;

    const ctx = this.chartMontantsRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: ['Montant attendu', 'Montant encaissé', 'Reste à encaisser'],
        datasets: [{
          label: 'Montants (TND)',
          data: [
            this.statistiquesGlobales.montantTotalAttendu,
            this.statistiquesGlobales.montantTotalEncaisse,
            this.statistiquesGlobales.montantRestant
          ],
          backgroundColor: ['#667eea', '#06d6a0', '#f5576c'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const value = context.parsed?.y ?? 0;  // Si null ou undefined, mettre 0
  return `${value.toLocaleString('fr-TN')} TND`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => `${value.toLocaleString()} TND`
            }
          }
        }
      }
    };

    this.chartMontants = new Chart(ctx, config);
  }

  creerGraphiqueEvolution(): void {
    if (this.chartEvolution) {
      this.chartEvolution.destroy();
    }

    if (this.statistiquesAnnees.length === 0 || !this.chartEvolutionRef) return;

    const ctx = this.chartEvolutionRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const annees = this.statistiquesAnnees.map(s => s.annee.toString());

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: annees,
        datasets: [
          {
            label: 'Nombre d\'étudiants',
            data: this.statistiquesAnnees.map(s => s.nombreEtudiants),
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            fill: true,
            tension: 0.4,
            yAxisID: 'y'
          },
          {
            label: 'Montant encaissé (TND)',
            data: this.statistiquesAnnees.map(s => s.montantEncaisse),
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6, 214, 160, 0.1)',
            fill: true,
            tension: 0.4,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              padding: 15,
              font: { size: 12, weight: 600 }
            }
          }
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Nombre d\'étudiants'
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'Montant (TND)'
            },
            grid: {
              drawOnChartArea: false
            }
          }
        }
      }
    };

    this.chartEvolution = new Chart(ctx, config);
  }

  formatMontant(montant: number): string {
    return new Intl.NumberFormat('fr-TN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(montant) + ' TND';
  }

  getPourcentage(valeur: number, total: number): number {
    return total > 0 ? Math.round((valeur / total) * 100) : 0;
  }
}
