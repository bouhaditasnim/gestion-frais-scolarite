package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.DtoMapper;
import com.scolarite.gestion_frais.dto.MessageResponse;
import com.scolarite.gestion_frais.dto.PaiementRequest;
import com.scolarite.gestion_frais.dto.PaiementResponse;
import com.scolarite.gestion_frais.model.Paiement;
import com.scolarite.gestion_frais.service.PaiementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/paiements")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class PaiementController {
    private final PaiementService paiementService;
    /**
     * Récupérer tous les paiements
     * GET /api/paiements
     */
    @GetMapping
    public ResponseEntity<List<PaiementResponse>> getAllPaiements() {
        List<Paiement> paiements = paiementService.findAllPaiement();
        List<PaiementResponse> response = paiements.stream()
                .map(DtoMapper::toPaiementResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    /**
     * Enregistrer un nouveau paiement
     * POST /api/paiements
     */
    @PostMapping
    public ResponseEntity<PaiementResponse> createPaiement(@Valid @RequestBody PaiementRequest request) {
        Paiement paiement = paiementService.createPaiement(request.getMontant(),request.getModePaiement(),request.getEtudiantId(),request.getDatePaiement());
        PaiementResponse response = DtoMapper.toPaiementResponse(paiement);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Supprimer un paiement
     * DELETE /api/paiements/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deletePaiement(@PathVariable Long id) {
        paiementService.deletePaiement(id);
        return ResponseEntity.ok(MessageResponse.success("Paiement supprimé avec succès"));
    }

    /**
     * Récupérer les paiements d'un étudiant
     * GET /api/paiements/etudiant/{etudiantId}
     */
    @GetMapping("/etudiant/{etudiantId}")
    public ResponseEntity<List<PaiementResponse>> getPaiementsByEtudiant(@PathVariable Long etudiantId) {
        List<Paiement> paiements = paiementService.getPaiementByEtudiantId(etudiantId);
        List<PaiementResponse> response = paiements.stream()
                .map(DtoMapper::toPaiementResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

}
