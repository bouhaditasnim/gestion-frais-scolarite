package com.scolarite.gestion_frais.repository;

import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.model.Paiement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface PaiementRepository extends JpaRepository<Paiement,Long> {
    List<Paiement> findByEtudiantId(Long etudiantId);

    @Query("SELECT COALESCE(SUM(p.montant), 0) FROM Paiement p WHERE p.etudiant.id = :etudiantId")
    BigDecimal calculerTotalPaye(@Param("etudiantId") Long etudiantId);

    long countByEtudiantId(Long etudiantId);
}