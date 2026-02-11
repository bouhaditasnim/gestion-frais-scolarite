package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StatistiqueParAnneeResponse {
    private Integer annee;
    private Integer nombreEtudiants;
    private Integer etudiantsAJour;
    private Integer etudiantsEnRetard;
    private BigDecimal montantTotal;
    private BigDecimal montantEncaisse;
    private BigDecimal montantRestant;
}
