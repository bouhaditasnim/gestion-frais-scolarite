package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.DtoMapper;
import com.scolarite.gestion_frais.dto.SituationFinanciereResponse;
import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.service.EtudiantService;
import com.scolarite.gestion_frais.service.PaiementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

/**
 * Controller pour l'espace étudiant
 * Permet aux étudiants d'accéder à leurs propres données
 */
@RestController
@RequestMapping("/api/etudiant")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class EtudiantEspaceController {

    private final EtudiantService etudiantService;
    private final PaiementService paiementService;

    /**
     * Récupérer MA situation financière (étudiant connecté)
     * @param authentication - Injecté automatiquement par Spring Security
     * @return SituationFinanciereResponse
     */
    @GetMapping("/ma-situation")
    public ResponseEntity<SituationFinanciereResponse> getMaSituation(Authentication authentication) {
        // Récupérer l'email de l'utilisateur connecté depuis le JWT
        String email = authentication.getName();

        // Trouver l'étudiant par son email
        Etudiant etudiant = etudiantService.findByEmail(email);

        // Calculer le total payé
        BigDecimal totalPaye = paiementService.calculerTotalPayee(etudiant.getId());

        // Créer et retourner la réponse
        SituationFinanciereResponse response = DtoMapper.toSituationFinanciereResponse(etudiant, totalPaye);

        return ResponseEntity.ok(response);
    }
}