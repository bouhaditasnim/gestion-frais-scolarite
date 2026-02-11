import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Paiement, PaiementRequest } from '../../models/paiement.model';

@Injectable({
  providedIn: 'root',
})
export class PaiementService {

  private apiUrl = 'http://localhost:8083/api/paiements';

  constructor(private http:HttpClient){}

  /**
   *
   * @returns recupere tous les paiements
   */
  getAllPaiements():Observable<Paiement[]>{
    return this.http.get<Paiement[]>(this.apiUrl);
  }

  /**
   * recupere les paiements d'un etudiant
   * @param id
   * @returns
   */
  getPaiementByEtudiant(id:number):Observable<Paiement[]>{
    return this.http.get<Paiement[]>(`${this.apiUrl}/etudiant/${id}`);
  }

  /**
   * creer un paiment
   * @param paiement
   * @returns
   */
  create(paiement:PaiementRequest):Observable<Paiement>{
    return this.http.post<Paiement>(this.apiUrl,paiement);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
