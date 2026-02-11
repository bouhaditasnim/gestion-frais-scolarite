package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StatistiquesGlobalesResponse {
    // Statistiques étudiants
    private Integer totalEtudiants;
    private Integer etudiantsAJour;
    private Integer etudiantsEnRetard;

    // Statistiques financières
    private BigDecimal montantTotalAttendu;
    private BigDecimal montantTotalEncaisse;
    private BigDecimal montantRestant;

    // Année active
    private Integer anneeActive;

}
