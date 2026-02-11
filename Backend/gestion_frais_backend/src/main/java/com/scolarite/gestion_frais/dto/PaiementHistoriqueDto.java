package com.scolarite.gestion_frais.dto;

import com.scolarite.gestion_frais.model.ModePaiement;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PaiementHistoriqueDto {
    private Long id;
    private BigDecimal montant;
    private ModePaiement modePaiement;
    private LocalDate datePaiement;
}
