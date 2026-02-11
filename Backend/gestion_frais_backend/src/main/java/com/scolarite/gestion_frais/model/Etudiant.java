package com.scolarite.gestion_frais.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="etudiant")
@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor

public class Etudiant extends Utilisateur{
    @Column(nullable=false, unique=true)
    private String matricule ;

    @ManyToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="frais_id",nullable=false)
    private FraisScolarite fraisScolarite;

    @OneToMany(mappedBy = "etudiant",fetch=FetchType.LAZY)
    @JsonIgnore
    private List<Paiement> paiements = new ArrayList<>();
}
