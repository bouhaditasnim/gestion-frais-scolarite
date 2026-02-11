package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EtudiantRetardResponse {
    private Long id;
    private String matricule;
    private String nom;
    private String prenom;
    private Integer annee;

    // Détails du retard
    private BigDecimal montantTotal;
    private BigDecimal totalPaye;
    private BigDecimal resteAPayer;
    private Integer nombrePaiements;
}
