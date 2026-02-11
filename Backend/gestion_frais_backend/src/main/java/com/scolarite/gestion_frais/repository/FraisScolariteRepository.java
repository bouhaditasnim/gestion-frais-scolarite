package com.scolarite.gestion_frais.repository;

import com.scolarite.gestion_frais.model.FraisScolarite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface FraisScolariteRepository extends JpaRepository<FraisScolarite,Long> {
    Optional<FraisScolarite> findByAnnee(Integer annee);
    boolean existsByAnnee(Integer annee);
}
