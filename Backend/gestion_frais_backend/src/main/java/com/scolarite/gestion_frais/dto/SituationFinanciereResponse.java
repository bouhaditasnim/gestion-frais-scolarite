package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SituationFinanciereResponse {
    // Informations de l'étudiant
    private String matricule;
    private String nom;
    private String prenom;
    private Integer annee;

    // Situation financière
    private BigDecimal montantTotal;
    private BigDecimal totalPaye;
    private BigDecimal resteAPayer;
    private String etatFinancier;

    // Historique des paiements
    private List<PaiementHistoriqueDto> historiquePaiements;
}
