package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.*;
import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.service.EtudiantService;
import com.scolarite.gestion_frais.service.PaiementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/etudiants")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class EtudiantController {
    private final EtudiantService etudiantService;
    private final PaiementService paiementService;

    /**
     * liste de tous les étudiants
     * @return List<EtudiantListResponse>
     */
    @GetMapping
    public ResponseEntity<List<EtudiantListResponse>> getAllEtudiants() {
        List<Etudiant> etudiants = this.etudiantService.findAll();
        List<EtudiantListResponse> response = etudiants.stream().map(etudiant->{
            BigDecimal totalPaye= this.paiementService.calculerTotalPayee(etudiant.getId());
                    return DtoMapper.toEtudiantListResponse(etudiant,totalPaye);
        }).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    /**
     * Récupérer les détails d'un etudiant by id
     * @param id
     * @return EtudiantDetailResponse
     */
    @GetMapping("id/{id}")
    public ResponseEntity<EtudiantDetailResponse> getEtudiantById(@Valid @PathVariable Long id){
        Etudiant etudiant = this.etudiantService.getEtudiantById(id);
        BigDecimal totalPaye= this.paiementService.calculerTotalPayee(id);
        EtudiantDetailResponse response = DtoMapper.toEtudiantDetailResponse(etudiant,totalPaye);
        return ResponseEntity.ok(response);
    }

    /**
     * Récupérer les détails d'un etudiant by matricule
     * @param matricule
     * @return EtudiantDetailResponse
     */
    @GetMapping("matricule/{matricule}")
    public ResponseEntity<EtudiantDetailResponse> getEtudiantById(@Valid @PathVariable String matricule){
        Etudiant etudiant = this.etudiantService.findByMatricule(matricule);
        BigDecimal totalPaye= this.paiementService.calculerTotalPayee(etudiant.getId());
        EtudiantDetailResponse response = DtoMapper.toEtudiantDetailResponse(etudiant,totalPaye);
        return ResponseEntity.ok(response);
    }

    /**
     * Rechercher des étudiants
     * @param search
     * @return List<EtudiantListResponse>
     */
    @GetMapping("/{search}")
    public ResponseEntity<List<EtudiantListResponse>> searchEtudiants(@Valid @PathVariable(value="search") String search){
        List<Etudiant> etudiants = this.etudiantService.searchEtudiants(search);
        List<EtudiantListResponse> response = etudiants.stream().map(etudiant->{
            BigDecimal totalPaye = this.paiementService.calculerTotalPayee(etudiant.getId());
            return DtoMapper.toEtudiantListResponse(etudiant,totalPaye);
        }).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    /**
     * Récupérer la situation financière
     * @param id
     * @return
     */
    @GetMapping("/{id}/situation")
    public ResponseEntity<SituationFinanciereResponse> getSituationFinanciere(@PathVariable Long id){
        Etudiant etudiant = this.etudiantService.getEtudiantById(id);
        BigDecimal totalPaye= this.paiementService.calculerTotalPayee(id);
        SituationFinanciereResponse response = DtoMapper.toSituationFinanciereResponse(etudiant,totalPaye);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/retards/annee/{annee}")
    public ResponseEntity<List<EtudiantRetardResponse>> getRetardsByAnnee(@Valid @PathVariable Integer annee) {
        // Récupérer tous les étudiants en retard
        List<Etudiant> etudiantsRetards = this.etudiantService.getEtudiantsEnRetard();

        // Filtrer par année
        List<Etudiant> retardsParAnnee = etudiantsRetards.stream()
                .filter(etudiant -> etudiant.getFraisScolarite().getAnnee().equals(annee))
                .collect(Collectors.toList());

        // Mapper en réponse
        List<EtudiantRetardResponse> response = retardsParAnnee.stream()
                .map(etudiant -> {
                    BigDecimal totalPaye = this.paiementService.calculerTotalPayee(etudiant.getId());
                    return DtoMapper.toEtudiantRetardResponse(etudiant, totalPaye);
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }


    @GetMapping("/annee/{annee}")
    public ResponseEntity<List<EtudiantListResponse>> getEtudiantByAnnee(@Valid @PathVariable(value="annee") Integer annee){
        List<Etudiant> etudiants = this.etudiantService.getEtudiantsByAnnee(annee);
        List<EtudiantListResponse> response = etudiants.stream().map(etudiant->{
            BigDecimal totalPaye = this.paiementService.calculerTotalPayee(etudiant.getId());
            return DtoMapper.toEtudiantListResponse(etudiant,totalPaye);
        }).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }


}
