package com.scolarite.gestion_frais.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name="frais_scolarite")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class FraisScolarite {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long  id;

    @Column(nullable = false,unique = true)
    private Integer annee;

    @Column(name="montant_total", nullable = false)
    private BigDecimal montantTotal;

    @OneToMany(mappedBy="fraisScolarite",fetch=FetchType.LAZY)
    @JsonIgnore
    private List<Etudiant> etudiants = new ArrayList<>();


}
