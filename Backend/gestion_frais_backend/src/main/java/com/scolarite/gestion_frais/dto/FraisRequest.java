package com.scolarite.gestion_frais.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FraisRequest {
    @NotNull(message="L'année est obligatoire")
    @Min(value=2000,message="L'année doit être supérieure à 2000")
    private Integer annee;

    @NotNull(message = "Le montant total est obligatoire")
    @Positive(message = "Le montant doit être positif")
    private BigDecimal montantTotal;
}
