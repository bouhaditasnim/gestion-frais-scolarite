package com.scolarite.gestion_frais.dto;


import com.scolarite.gestion_frais.model.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponse {
    private String token;
    private Long Id;
    private String nom;
    private String prenom;
    private String email;
    private Role role;

    // Pour etudiants
    private String matricule;
    private Integer annee;

    //Constructeur pour Admin
    public LoginResponse(String token, Long id, String nom, String prenom, String email, Role role) {
        this.token = token;
        this.Id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.role = role;
    }

}
