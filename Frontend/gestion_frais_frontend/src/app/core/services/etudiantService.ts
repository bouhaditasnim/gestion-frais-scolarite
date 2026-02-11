import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Etudiant, DetailEtudiant, SituationFinanciere } from '../../models/etudiant.model';

@Injectable({
  providedIn: 'root',
})
export class EtudiantService {
  /**
   * url de l'api
   */
  private apiUrl='http://localhost:8083/api/etudiants';
  private apiEtudiantUrl='http://localhost:8083/api/etudiant';

  constructor(private http:HttpClient){}

  /**
   * recuperer la liste des etudiants
   * @returns Etudiants
   */
  getListeDesEtudiants():Observable<Etudiant[]>{
    return this.http.get<Etudiant[]>(this.apiUrl);
  }
  /**
   * recupere un etudiant par son id
   * @param id
   * @returns
   */
  getById(id:number):Observable<DetailEtudiant>{
    return this.http.get<DetailEtudiant>(`${this.apiUrl}/id/${id}`);
  }
  /**
   * rechercher des etudiants
   * @param search
   * @returns
   */
  search(search:string):Observable<Etudiant[]>{
    return this.http.get<Etudiant[]>(`${this.apiUrl}/${search}`);
  }
  /**
   * recupere MA situation financiere (ETUDIANT connecté)
   * Utilise le JWT pour identifier automatiquement l'étudiant
   * @returns
   */
  getMaSituationFinanciere():Observable<SituationFinanciere>{
    return this.http.get<SituationFinanciere>(`${this.apiEtudiantUrl}/ma-situation`);
  }
  /**
   * recupere la liste des etudiants en retards
   * @returns
   */
  getEtudiantRetards(annee:number):Observable<Etudiant[]>{
    return this.http.get<Etudiant[]>(`${this.apiUrl}/retards/annee/${annee}`);
  }
  /**
   * filtrer les etudiants par année scolaire
   * @param annee
   * @returns
   */
  filtrerEtudiantsByAnnée(annee:number):Observable<Etudiant[]>{
    return this.http.get<Etudiant[]>(`${this.apiUrl}/annee/${annee}`);
  }

}

