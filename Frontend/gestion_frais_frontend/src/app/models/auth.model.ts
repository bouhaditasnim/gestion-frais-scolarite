export interface LoginRequest{
  email:string;
  password:string;
}
export interface LoginResponse{
  token:string;
  id:number;
  nom:string;
  prenom:string;
  email:string;
  role:'ADMIN'|'ETUDIANT';
  matricule?:string;
  annee?:number;
}
export interface User{
  id:number;
  nom:string;
  prenom:string;
  email:string;
  role:'ADMIN'|'ETUDIANT';
  matricule?:string;
  annee?:number;
}


