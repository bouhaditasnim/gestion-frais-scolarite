package com.scolarite.gestion_frais.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FraisResponse {
    private Long id;
    private Integer annee;
    private BigDecimal montantTotal;
    private Integer nombreEtudiants;

}
