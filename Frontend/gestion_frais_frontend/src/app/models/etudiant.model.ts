import { Paiement } from "./paiement.model";

export interface Etudiant{
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  annee: number;
  montantTotal: number;
  totalPaye: number;
  resteAPayer: number;
  etatFinancier: 'À jour' | 'En retard';
  nombrePaiements?: number;
}

export interface DetailEtudiant extends Etudiant{
  paiements: Paiement[];
}
export interface SituationFinanciere {
  matricule: string;
  nom: string;
  prenom: string;
  annee: number;
  montantTotal: number;
  totalPaye: number;
  resteAPayer: number;
  etatFinancier: 'À jour' | 'En retard';
  historiquePaiements: Paiement[];
}
