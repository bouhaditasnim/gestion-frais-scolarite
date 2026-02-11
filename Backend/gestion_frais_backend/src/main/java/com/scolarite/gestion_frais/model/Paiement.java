package com.scolarite.gestion_frais.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
@Entity
@Table(name="paiement")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Paiement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="date_paiement", nullable = false)
    private LocalDate datePaiement;

    @Column(nullable = false)
    private BigDecimal montant;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false,name="mode_paiement")
    private ModePaiement modePaiement;

    @ManyToOne
    @JoinColumn(name = "etudiant_id", nullable = false)
    @JsonIgnore
    private Etudiant etudiant;

    public Paiement(BigDecimal montant, ModePaiement modePaiement, Etudiant etudiant) {
        this.montant = montant;
        this.modePaiement = modePaiement;
        this.etudiant = etudiant;
        this.datePaiement = LocalDate.now();
    }

}
