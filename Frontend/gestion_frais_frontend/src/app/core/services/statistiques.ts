import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StatistiquesAnnee, StatistiquesGlobales } from '../../models/statistiques.model';

@Injectable({
  providedIn: 'root',
})
export class StatistiquesService {
  private apiUrl='http://localhost:8083/api/statistiques';

  constructor(private http:HttpClient){

  }
  /**
   * recupere les statistiques globales d'etablissement
   * @returns
   */
  getStatGlobal():Observable<StatistiquesGlobales>{
    return this.http.get<StatistiquesGlobales>(`${this.apiUrl}/globales`);
  }
  /**
   * recupere les statistiques d'une année donnée
   * @param annee
   * @returns
   */
  getStatByAnnee(annee:number):Observable<StatistiquesAnnee>{
    return this.http.get<StatistiquesAnnee>(`${this.apiUrl}/annee/${annee}`);
  }

  /**
   * recupere les statistiques de toutes les années
   * @returns
   */
  getStatToutesAnnees():Observable<StatistiquesAnnee[]>{
    return this.http.get<StatistiquesAnnee[]>(`${this.apiUrl}/toutes-annees`);
  }
}
