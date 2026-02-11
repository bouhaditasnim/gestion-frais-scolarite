export interface StatistiquesGlobales {
  totalEtudiants: number;
  etudiantsAJour: number;
  etudiantsEnRetard: number;
  montantTotalAttendu: number;
  montantTotalEncaisse: number;
  montantRestant: number;
  anneeActive: number;
}

export interface StatistiquesAnnee {
  annee: number;
  nombreEtudiants: number;
  etudiantsAJour: number;
  etudiantsEnRetard: number;
  montantTotal: number;
  montantEncaisse: number;
  montantRestant: number;
}
