package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EtudiantListResponse {
    private Long id;
    private String matricule;
    private String nom;
    private String prenom;
    private String email;
    private Integer annee;

    // Situation financière résumée
    private BigDecimal montantTotal;
    private BigDecimal totalPaye;
    private BigDecimal resteAPayer;
    private String etatFinancier; // "À jour" ou "En retard"

}
