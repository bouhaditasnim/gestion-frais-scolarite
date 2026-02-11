package com.scolarite.gestion_frais.dto;

import com.scolarite.gestion_frais.model.ModePaiement;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PaiementRequest {

    @NotNull(message="L'ID de l'étudiant est obligatoire")
    private Long EtudiantId;

    @NotNull(message="Le montant est obligatoire")
    @Positive(message="le montant doit être positif")
    private BigDecimal montant;

    @NotNull(message = "Le mode de paiement est obligatoire")
    private ModePaiement modePaiement;

    private LocalDate datePaiement;
}
