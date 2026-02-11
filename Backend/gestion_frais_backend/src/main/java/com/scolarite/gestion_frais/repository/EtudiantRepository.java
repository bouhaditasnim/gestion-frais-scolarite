package com.scolarite.gestion_frais.repository;

import com.scolarite.gestion_frais.model.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EtudiantRepository extends JpaRepository<Etudiant,Long> {
    Optional<Etudiant> findByMatricule(String matricule);

    @Query("SELECT e FROM Etudiant e WHERE " +
            "LOWER(e.nom) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "LOWER(e.prenom) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "LOWER(e.matricule) LIKE LOWER(CONCAT('%', :search, '%'))")

    List<Etudiant> searchByNomOrPrenomOrMatricule(@Param("search") String search);

    List<Etudiant> findByFraisScolariteAnnee(Integer annee);

    /**
     *recupere les etudiants qui sont en retard
     */
    @Query("SELECT e FROM Etudiant e WHERE " +
            "(SELECT COALESCE(SUM(p.montant), 0) FROM Paiement p " +
            "WHERE p.etudiant.id = e.id) < e.fraisScolarite.montantTotal")
    List<Etudiant> findEtudiantsEnRetard();

    Optional<Etudiant> findByEmail(String email);
}
