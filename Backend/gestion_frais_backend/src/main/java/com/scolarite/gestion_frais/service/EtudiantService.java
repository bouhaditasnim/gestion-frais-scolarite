package com.scolarite.gestion_frais.service;

import com.scolarite.gestion_frais.exception.RessourseNotFoundException;
import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.repository.EtudiantRepository;
import com.scolarite.gestion_frais.repository.PaiementRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
@AllArgsConstructor
public class EtudiantService {
    private final EtudiantRepository etudiantRepository;
    private final PaiementRepository paiementRepository;

    public List<Etudiant> findAll() {
        return etudiantRepository.findAll();
    }

    public Etudiant findByMatricule(String matricule) {
        return etudiantRepository.findByMatricule(matricule).orElseThrow(()->new RessourseNotFoundException("Etudaint","matricule",matricule));
    }


    public Etudiant getEtudiantById(Long id) {
        return etudiantRepository.findById(id).orElseThrow(()->new RessourseNotFoundException("Etudaint","id",id));
    }

    /**Etudaint
     * Rechercher des étudiants
     */
    public List<Etudiant> searchEtudiants(String search) {
        return etudiantRepository.searchByNomOrPrenomOrMatricule(search);
    }

    /**
     * Obtenir la situation financière complète
     */
    public Map<String, Object> getSituationFinanciere(Long etudiantId) {
        Etudiant etudiant = getEtudiantById(etudiantId);
        BigDecimal montantTotal = etudiant.getFraisScolarite().getMontantTotal();
        BigDecimal totalPaye = paiementRepository.calculerTotalPaye(etudiantId);
        BigDecimal resteAPayer = montantTotal.subtract(totalPaye);
        boolean enRetard = resteAPayer.compareTo(BigDecimal.ZERO) > 0;

        Map<String, Object> situation = new HashMap<>();
        situation.put("etudiant", etudiant);
        situation.put("montantTotal", montantTotal);
        situation.put("totalPaye", totalPaye);
        situation.put("resteAPayer", resteAPayer);
        situation.put("enRetard", enRetard);
        situation.put("nombrePaiements", paiementRepository.countByEtudiantId(etudiantId));

        return situation;
    }

    /**
     * Lister les étudiants en retard
     */
    public List<Etudiant> getEtudiantsEnRetard() {
        return etudiantRepository.findEtudiantsEnRetard();
    }

    /**
     * Filtrer par année
     */
    public List<Etudiant> getEtudiantsByAnnee(Integer annee) {
        return etudiantRepository.findByFraisScolariteAnnee(annee);
    }
    /**
     * Trouver un étudiant par email
     * @param email
     * @return Etudiant
     */
    public Etudiant findByEmail(String email) {
        return etudiantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé avec l'email: " + email));
    }


}
