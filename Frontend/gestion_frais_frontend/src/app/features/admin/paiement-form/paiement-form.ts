import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EtudiantService } from '../../../core/services/etudiantService';
import { Etudiant } from '../../../models/etudiant.model';
import { PaiementRequest } from '../../../models/paiement.model';
import { PaiementService } from '../../../core/services/paiement';
import { Sidebar } from '../../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-paiement-form',
  standalone: true,
  imports: [CommonModule, FormsModule,Sidebar],
  templateUrl: './paiement-form.html',
  styleUrls: ['./paiement-form.css']
})
export class PaiementForm implements OnInit {
  // Données
  etudiants: Etudiant[] = [];

  // Formulaire
  paiement: PaiementRequest = {
    EtudiantId: 0,
    montant: 0,
    modePaiement: 'ESPECES',
    datePaiement: new Date().toISOString().split('T')[0]
  };

  // États
  loading = false;
  message = '';
  messageType: 'success' | 'error' = 'error';
  selectedEtudiant: Etudiant | null = null;

  // Options
  modesPaiement = ['ESPECES', 'CHEQUE', 'VIREMENT'];

  constructor(
    private etudiantService: EtudiantService,
    private paiementService: PaiementService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEtudiants();
  }

  // Charger tous les étudiants
  loadEtudiants() {
    this.loading = true;
    this.etudiantService.getListeDesEtudiants().subscribe({
      next: (data) => {
        this.etudiants = data;
        this.loading = false;
      },
      error: () => {
        this.showMessage('Erreur de chargement des étudiants', 'error');
        this.loading = false;
      }
    });
  }

  // Quand on sélectionne un étudiant
  onEtudiantChange(event: any) {
    const id = Number(event.target.value);
    if (id) {
      this.selectedEtudiant = this.etudiants.find(e => e.id === id) || null;
      if (this.selectedEtudiant) {
        this.paiement.montant = this.selectedEtudiant.resteAPayer;
      }
    } else {
      this.selectedEtudiant = null;
    }
  }

  // Valider le paiement
  submit() {
    // Validation
    if (!this.paiement.EtudiantId) {
      this.showMessage('Veuillez sélectionner un étudiant', 'error');
      return;
    }

    if (this.paiement.montant <= 0) {
      this.showMessage('Le montant doit être supérieur à 0', 'error');
      return;
    }

    if (this.selectedEtudiant && this.paiement.montant > this.selectedEtudiant.resteAPayer) {
      this.showMessage(`Le montant ne peut dépasser ${this.selectedEtudiant.resteAPayer} DT`, 'error');
      return;
    }

    this.loading = true;
    this.paiementService.create(this.paiement).subscribe({
      next: () => {
        this.showMessage('Paiement enregistré avec succès !', 'success');
        this.loading = false;

        // Réinitialiser le formulaire
        this.resetForm();

        // Recharger les étudiants pour mettre à jour les soldes
        this.loadEtudiants();
      },
      error: (error) => {
        this.showMessage(error.error?.message || 'Erreur d\'enregistrement', 'error');
        this.loading = false;
      }
    });
  }

  // Réinitialiser
  resetForm() {
    this.paiement = {
      EtudiantId: 0,
      montant: 0,
      modePaiement: 'ESPECES',
      datePaiement: new Date().toISOString().split('T')[0]
    };
    this.selectedEtudiant = null;
  }

  // Afficher message
  showMessage(text: string, type: 'success' | 'error') {
    this.message = text;
    this.messageType = type;
    setTimeout(() => this.message = '', 3000);
  }

  // Navigation
  goToEtudiants() {
    this.router.navigate(['/admin/etudiants']);
  }

  goToPaiements() {
    this.router.navigate(['/admin/paiements']);
  }

  goToDashboard() {
    this.router.navigate(['/admin/dashboard']);
  }
}
