package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EtudiantDetailResponse {

    // Informations personnelles
    private Long id;
    private String matricule;
    private String nom;
    private String prenom;
    private String email;

    // Informations académiques
    private Integer annee;

    // Situation financière détaillée
    private BigDecimal montantTotal;
    private BigDecimal totalPaye;
    private BigDecimal resteAPayer;
    private String etatFinancier;
    private Integer nombrePaiements;

    // Historique des paiements
    private List<PaiementResponse> paiements;
}
