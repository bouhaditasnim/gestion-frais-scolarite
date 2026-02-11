package com.scolarite.gestion_frais.service;

import com.scolarite.gestion_frais.exception.FraisNotFoundException;
import com.scolarite.gestion_frais.model.FraisScolarite;
import com.scolarite.gestion_frais.repository.FraisScolariteRepository;
import lombok.AllArgsConstructor;
import org.apache.coyote.BadRequestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
@AllArgsConstructor
public class FraisScolariteService {
    public final FraisScolariteRepository fraisScolariteRepository;


    public FraisScolarite ajouterFraisScolarite(Integer annee, BigDecimal montantTotal) throws BadRequestException {
      if(annee == null){
          throw new BadRequestException("L'année scolaire est obligatoire");
      }
      if(montantTotal == null){
          throw new BadRequestException("Le montant doit être positif");

      }
      FraisScolarite fraisScolarite =fraisScolariteRepository.findByAnnee(annee).orElse(new FraisScolarite());
      fraisScolarite.setAnnee(annee);
      fraisScolarite.setMontantTotal(montantTotal);
      return this.fraisScolariteRepository.save(fraisScolarite);
    }


    public FraisScolarite getFraisScolarite(Integer annee) {
        return this.fraisScolariteRepository.findByAnnee(annee).orElseThrow(()-> new FraisNotFoundException(annee));
    }


    public List<FraisScolarite> getAllFraisScolarite() {
        return this.fraisScolariteRepository.findAll();
    }


    public void supprimerFrais(Long id) {
        FraisScolarite frais = fraisScolariteRepository.findById(id)
                .orElseThrow(() ->
                        new FraisNotFoundException("Frais de scolarité introuvables"));

        fraisScolariteRepository.delete(frais);
    }
}
