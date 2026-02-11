import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FraisRequest, FraisScolarite } from '../../models/frais.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FraisService {

  private apiUrl="http://localhost:8083/api/frais";

  constructor(private http:HttpClient){}

  /**
   * recupere les frais scolarité
   * @returns
   */
  getAllFrais():Observable<FraisScolarite[]>{
    return this.http.get<FraisScolarite[]>(this.apiUrl);
  }
  /**
   * recupere un frais par annee
   * @param annee
   * @returns
   */
  getFraisByAnnee(annee:number):Observable<FraisScolarite>{
    return this.http.get<FraisScolarite>(`${this.apiUrl}/${annee}`);
  }

  /**
   * Créer ou modifier des frais
   * @param frais
   * @returns
   */
  save(frais:FraisRequest):Observable<FraisScolarite>{
    return this.http.post<FraisScolarite>(this.apiUrl,frais);
  }

  deleteFrais(id:number):Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
