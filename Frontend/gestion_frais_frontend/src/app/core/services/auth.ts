import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse, User } from '../../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  /**
   * url api pour authentification
   */
  private apiUrl = 'http://localhost:8083/api/auth';

  /**
   * une variable spéciale qui garde une valeur (ici l’utilisateur connecté)
   */
  private curentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());

  /**
   * sous forme d’Observable pour que les composants puissent s’abonner et réagir automatiquement aux changements
   */
  curentUser$ = this.curentUserSubject.asObservable();


  constructor(private http:HttpClient,private router:Router){}

  /**
  * recupere user de localStorage
  */
  private getUserFromStorage(): User | null{
    const user=localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * se connecter
  */
  login(userLog : LoginRequest) : Observable<LoginResponse>{
  return this.http.post<LoginResponse>(`${this.apiUrl}/login`, userLog)
      .pipe(
        tap(response => {
          // Sauvegarder le token et l'utilisateur
          this.saveToken(response.token);
          this.saveUser(response);
          this.curentUserSubject.next(this.mapToUser(response));
        })
      );
  }

  /**
    * enregistre token d'utilisateur dans le localstrorage
    */
  private saveToken(token : string) : void{
    localStorage.setItem('token',token);
  }
  /**
   * enregistrer l'utilisateur en localStorage
   * @param response
   */
  private saveUser(response : LoginResponse) : void {
    const user : User = this.mapToUser(response);
    localStorage.setItem('user',JSON.stringify(user));
  }

  /**
   * convertir LoginResponse en User
   * @param response
   * @returns user
   */
  private mapToUser(response : LoginResponse) : User {
    return {
      id: response.id,
      nom: response.nom,
      prenom: response.prenom,
      email: response.email,
      role: response.role,
      matricule: response.matricule,
      annee: response.annee
    };
  }

  /**
   * se deconnecter
   */
  logout():void{
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.curentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  /**
   * recupere token du localStorage
   * @returns token
   */
  getToken() : string | null {
    return localStorage.getItem('token');
  }

  /**
   * Vérifier si l'utilisateur est connecté
   */
  isAuthenticated() : boolean {
    return !!this.getToken();
  }

  /**
   * Récupérer l'utilisateur actuel
   */
  getCurrentUser():User|null{
    return this.curentUserSubject.value;
  }
  /**
   * Vérifier si l'utilisateur est admin
   */
  isAdmin():boolean{
    const user = this.getCurrentUser();
    return user?.role === 'ADMIN';
  }
  /**
   * Vérifier si l'utilisateur est étudiant
   */
  isEtudiant():boolean{
    const user = this.getCurrentUser();
    return user?.role === 'ETUDIANT';
  }

}
