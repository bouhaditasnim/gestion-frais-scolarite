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
public class PaiementResponse {
    private Long id;
    private BigDecimal montant;
    private ModePaiement modePaiement;
    private LocalDate datePaiement;

    //Info de l'étudiant
    private Long idEtudiant;
    private String etudiantNom;
    private String etudiantPrenom;
    private String etudiantMatricule;
}
