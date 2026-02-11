package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.StatistiqueParAnneeResponse;
import com.scolarite.gestion_frais.dto.StatistiquesGlobalesResponse;
import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.model.FraisScolarite;
import com.scolarite.gestion_frais.service.EtudiantService;
import com.scolarite.gestion_frais.service.FraisScolariteService;
import com.scolarite.gestion_frais.service.PaiementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Controller pour les statistiques financières
 */
@RestController
@RequestMapping("/api/statistiques")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class StatistiqueController {
    private final EtudiantService etudiantService;
    private final PaiementService paiementService;
    private final FraisScolariteService fraisScolariteService;

    /**
     * Statistiques globales
     * GET /api/statistiques/globales
     */
    @GetMapping("/globales")
    public ResponseEntity<StatistiquesGlobalesResponse> getStatistiquesGlobales() {
        List<Etudiant> tousEtudiants = etudiantService.findAll();
        List<Etudiant> etudiantsEnRetard = etudiantService.getEtudiantsEnRetard();

        BigDecimal montantTotalAttendu = BigDecimal.ZERO;
        BigDecimal montantTotalEncaisse = BigDecimal.ZERO;

        for (Etudiant etudiant : tousEtudiants) {
            BigDecimal fraisEtudiant = etudiant.getFraisScolarite().getMontantTotal();
            BigDecimal payeEtudiant = paiementService.calculerTotalPayee(etudiant.getId());
            montantTotalAttendu = montantTotalAttendu.add(fraisEtudiant);
            montantTotalEncaisse = montantTotalEncaisse.add(payeEtudiant);
        }

        Integer anneeActive = tousEtudiants.isEmpty() ? null :
                tousEtudiants.stream()
                        .map(e -> e.getFraisScolarite().getAnnee())
                        .max(Integer::compareTo)
                        .orElse(null);

        StatistiquesGlobalesResponse response = new StatistiquesGlobalesResponse();
        response.setTotalEtudiants(tousEtudiants.size());
        response.setEtudiantsAJour(tousEtudiants.size() - etudiantsEnRetard.size());
        response.setEtudiantsEnRetard(etudiantsEnRetard.size());
        response.setMontantTotalAttendu(montantTotalAttendu);
        response.setMontantTotalEncaisse(montantTotalEncaisse);
        response.setMontantRestant(montantTotalAttendu.subtract(montantTotalEncaisse));
        response.setAnneeActive(anneeActive);

        return ResponseEntity.ok(response);
    }

    /**
     * Statistiques par année
     * GET /api/statistiques/annee/{annee}
     */
    @GetMapping("/annee/{annee}")
    public ResponseEntity<StatistiqueParAnneeResponse> getStatistiquesByAnnee(@PathVariable Integer annee) {
        List<Etudiant> etudiantsAnnee = etudiantService.getEtudiantsByAnnee(annee);
        FraisScolarite frais = fraisScolariteService.getFraisScolarite(annee);

        BigDecimal montantTotal = frais.getMontantTotal()
                .multiply(new BigDecimal(etudiantsAnnee.size()));
        BigDecimal montantEncaisse = BigDecimal.ZERO;
        int etudiantsEnRetardCount = 0;

        for (Etudiant etudiant : etudiantsAnnee) {
            BigDecimal payeEtudiant = paiementService.calculerTotalPayee(etudiant.getId());
            montantEncaisse = montantEncaisse.add(payeEtudiant);

            BigDecimal resteAPayer = paiementService.calculerResteAPayer(etudiant.getId());
            if (resteAPayer.compareTo(BigDecimal.ZERO) > 0) {
                etudiantsEnRetardCount++;
            }
        }

        StatistiqueParAnneeResponse response = new StatistiqueParAnneeResponse();
        response.setAnnee(annee);
        response.setNombreEtudiants(etudiantsAnnee.size());
        response.setEtudiantsAJour(etudiantsAnnee.size() - etudiantsEnRetardCount);
        response.setEtudiantsEnRetard(etudiantsEnRetardCount);
        response.setMontantTotal(montantTotal);
        response.setMontantEncaisse(montantEncaisse);
        response.setMontantRestant(montantTotal.subtract(montantEncaisse));

        return ResponseEntity.ok(response);
    }

    /**
     * Statistiques de toutes les années
     * GET /api/statistiques/toutes-annees
     */
    @GetMapping("/toutes-annees")
    public ResponseEntity<List<StatistiqueParAnneeResponse>> getStatistiquesToutesAnnees() {
        List<FraisScolarite> tousFrais = fraisScolariteService.getAllFraisScolarite();
        List<StatistiqueParAnneeResponse> responseList = new ArrayList<>();

        for (FraisScolarite frais : tousFrais) {
            List<Etudiant> etudiantsAnnee = etudiantService.getEtudiantsByAnnee(frais.getAnnee());

            BigDecimal montantTotal = frais.getMontantTotal()
                    .multiply(new BigDecimal(etudiantsAnnee.size()));
            BigDecimal montantEncaisse = BigDecimal.ZERO;
            int etudiantsEnRetardCount = 0;

            for (Etudiant etudiant : etudiantsAnnee) {
                BigDecimal payeEtudiant = paiementService.calculerTotalPayee(etudiant.getId());
                montantEncaisse = montantEncaisse.add(payeEtudiant);

                BigDecimal resteAPayer = paiementService.calculerResteAPayer(etudiant.getId());
                if (resteAPayer.compareTo(BigDecimal.ZERO) > 0) {
                    etudiantsEnRetardCount++;
                }
            }

            StatistiqueParAnneeResponse response = new StatistiqueParAnneeResponse();
            response.setAnnee(frais.getAnnee());
            response.setNombreEtudiants(etudiantsAnnee.size());
            response.setEtudiantsAJour(etudiantsAnnee.size() - etudiantsEnRetardCount);
            response.setEtudiantsEnRetard(etudiantsEnRetardCount);
            response.setMontantTotal(montantTotal);
            response.setMontantEncaisse(montantEncaisse);
            response.setMontantRestant(montantTotal.subtract(montantEncaisse));

            responseList.add(response);
        }

        return ResponseEntity.ok(responseList);
    }
}
