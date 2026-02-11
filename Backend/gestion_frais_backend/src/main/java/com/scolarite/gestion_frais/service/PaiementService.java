package com.scolarite.gestion_frais.service;

import com.scolarite.gestion_frais.exception.BadRequestException;
import com.scolarite.gestion_frais.exception.InsufficientPaiementEsception;
import com.scolarite.gestion_frais.exception.RessourseNotFoundException;
import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.model.ModePaiement;
import com.scolarite.gestion_frais.model.Paiement;
import com.scolarite.gestion_frais.repository.EtudiantRepository;
import com.scolarite.gestion_frais.repository.PaiementRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
@AllArgsConstructor
public class PaiementService {
    private final PaiementRepository paiementRepository;
    private final EtudiantService etudiantService;

    public Paiement createPaiement(BigDecimal montant, ModePaiement modePaiement, Long etudiantId,LocalDate datePaiement){
        if(montant==null){
            throw new BadRequestException("Le montant doit être positif");
        }
        Etudiant etudiant = etudiantService.getEtudiantById(etudiantId);
        BigDecimal resteAPayer = calculerResteAPayer(etudiantId);
        if(montant.compareTo(resteAPayer)>0){
            throw new InsufficientPaiementEsception(montant,resteAPayer);
        }
        Paiement paiement = new Paiement();
        paiement.setEtudiant(etudiant);
        paiement.setMontant(montant);
        paiement.setDatePaiement(datePaiement != null ? datePaiement : LocalDate.now());
        paiement.setModePaiement(modePaiement);
        return paiementRepository.save(paiement);
    }


    public List<Paiement> findAllPaiement(){
        return this.paiementRepository.findAll();
    }


    public void deletePaiement(Long paiementId){
        Paiement paiement = paiementRepository.findById(paiementId).orElseThrow(() -> new RessourseNotFoundException("Paiement","id",paiementId));
        this.paiementRepository.delete(paiement);
    }


    public List<Paiement> getPaiementByEtudiantId(Long etudiantId){
        return this.paiementRepository.findByEtudiantId(etudiantId);
    }


    public BigDecimal calculerTotalPayee(Long etudiantId){
        return this.paiementRepository.calculerTotalPaye(etudiantId);
    }


    public BigDecimal calculerResteAPayer(Long etudiantId){
        Etudiant etudiant=etudiantService.getEtudiantById(etudiantId);
        BigDecimal montantTotal = etudiant.getFraisScolarite().getMontantTotal();
        BigDecimal totalPaye = calculerTotalPayee(etudiantId);
        return montantTotal.subtract(totalPaye);
    }


    public Long countByEtudiantId(Long etudiantId){
        return this.paiementRepository.countByEtudiantId(etudiantId);
    }

}
