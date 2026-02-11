package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.DtoMapper;
import com.scolarite.gestion_frais.dto.FraisRequest;
import com.scolarite.gestion_frais.dto.FraisResponse;
import com.scolarite.gestion_frais.dto.MessageResponse;
import com.scolarite.gestion_frais.exception.BadRequestException;
import com.scolarite.gestion_frais.model.FraisScolarite;
import com.scolarite.gestion_frais.service.FraisScolariteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/frais")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class FraisController {
    private final FraisScolariteService fraisScolariteService;

    /**
     * Récupérer tous les frais
     * GET /api/frais
     */
    @GetMapping
    public ResponseEntity<List<FraisResponse>> getAllFrais() {
        List<FraisScolarite> fraisList = fraisScolariteService.getAllFraisScolarite();
        List<FraisResponse> response = fraisList.stream()
                .map(DtoMapper::toFraisResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    /**
     * Récupérer les frais d'une année
     * GET /api/frais/{annee}
     */
    @GetMapping("/{annee}")
    public ResponseEntity<FraisResponse> getFraisByAnnee(@Valid @PathVariable Integer annee) {
        FraisScolarite frais = fraisScolariteService.getFraisScolarite(annee);
        FraisResponse response = DtoMapper.toFraisResponse(frais);
        return ResponseEntity.ok(response);
    }

    /**
     * Ajouter ou modifier les frais
     * POST /api/frais
     */
    @PostMapping
    public ResponseEntity<FraisResponse> ajouterOuModifierFrais(@Valid @RequestBody FraisRequest request)
            throws BadRequestException, org.apache.coyote.BadRequestException {
        FraisScolarite frais = fraisScolariteService.ajouterFraisScolarite(
                request.getAnnee(),
                request.getMontantTotal()
        );
        FraisResponse response = DtoMapper.toFraisResponse(frais);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Supprimer les frais
     * DELETE /api/frais/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> supprimerFrais(@PathVariable Long id) {
        fraisScolariteService.supprimerFrais(id);
        return ResponseEntity.ok(MessageResponse.success("Frais supprimés avec succès"));
    }
}
