export interface FraisScolarite {
  id: number;
  annee: number;
  montantTotal: number;
  nombreEtudiants: number;
}

export interface FraisRequest {
  annee: number;
  montantTotal: number;
}
