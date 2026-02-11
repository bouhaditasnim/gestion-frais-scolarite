export interface Paiement {
  id: number;
  montant: number;
  modePaiement: 'ESPECES' | 'CHEQUE' | 'VIREMENT' | string;
  datePaiement: string | Date;
  idEtudiant: number;
  etudiantNom: string;
  etudiantPrenom: string;
  etudiantMatricule: string;
}
export interface PaiementRequest {
  EtudiantId: number;
  montant: number;
  modePaiement: string;
  datePaiement?: string;
}
