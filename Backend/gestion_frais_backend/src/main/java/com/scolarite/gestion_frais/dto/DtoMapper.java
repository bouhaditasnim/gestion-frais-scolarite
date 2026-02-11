package com.scolarite.gestion_frais.dto;

import com.scolarite.gestion_frais.model.Etudiant;
import com.scolarite.gestion_frais.model.FraisScolarite;
import com.scolarite.gestion_frais.model.Paiement;
import com.scolarite.gestion_frais.model.Utilisateur;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Classe utilitaire pour convertir les entités en DTOs
 */
public class DtoMapper {

    /**
     * Convertir liste Paiement en liste PaiementResponse
     */
    public static List<PaiementResponse> toPaiementsResponse(List<Paiement> paiements){
        return paiements.stream().map(DtoMapper::toPaiementResponse).collect(Collectors.toList());
    }
    private static String calculerEtatFinancier(BigDecimal reste) {
        return reste.compareTo(BigDecimal.ZERO) <= 0
                ? "À jour"
                : "En retard";
    }
    /**
     * Convertir liste Paiement en liste PaiementHistoriqueDto
     */
    public static List<PaiementHistoriqueDto> toPaiementsHistoriqueDto(List<Paiement> paiements){
        return paiements.stream().map(DtoMapper::toPaiementHistoriqueDto).collect(Collectors.toList());
    }

    /**
     * Convertir Utilisateur en LoginResponse
     */
    public static LoginResponse toLoginResponse(Utilisateur utilisateur,String token) {
        LoginResponse response = new LoginResponse();
        response.setToken(token);
        response.setId(utilisateur.getId());
        response.setNom(utilisateur.getNom());
        response.setPrenom(utilisateur.getPrenom());
        response.setEmail(utilisateur.getEmail());
        response.setRole(utilisateur.getRole());
        if(utilisateur instanceof Etudiant){
            Etudiant etudiant=(Etudiant) utilisateur;
            response.setMatricule(etudiant.getMatricule());
            response.setAnnee(etudiant.getFraisScolarite().getAnnee());
        }
        return response;
    }

    /**
     * Convertir Paiement en PaiementResponse
     */
    public static PaiementResponse toPaiementResponse(Paiement paiement) {
        PaiementResponse response = new PaiementResponse();
        response.setId(paiement.getId());
        response.setMontant(paiement.getMontant());
        response.setModePaiement(paiement.getModePaiement());
        response.setDatePaiement(paiement.getDatePaiement());
        response.setIdEtudiant(paiement.getEtudiant().getId());
        response.setEtudiantNom(paiement.getEtudiant().getNom());
        response.setEtudiantPrenom(paiement.getEtudiant().getPrenom());
        response.setEtudiantMatricule(paiement.getEtudiant().getMatricule());
        return response;
    }

    /**
     * Convertir Paiement en PaiementHistoriqueDto
     */
    public static PaiementHistoriqueDto toPaiementHistoriqueDto(Paiement paiement){
        PaiementHistoriqueDto response = new PaiementHistoriqueDto();
        response.setId(paiement.getId());
        response.setMontant(paiement.getMontant());
        response.setModePaiement(paiement.getModePaiement());
        response.setDatePaiement(paiement.getDatePaiement());
        return response;
    }

    /**
     * Convertir FraisScolarite en FraisResponse
     */
    public static FraisResponse toFraisResponse(FraisScolarite fraisScolarite) {
        FraisResponse response = new FraisResponse();
        response.setId(fraisScolarite.getId());
        response.setAnnee(fraisScolarite.getAnnee());
        response.setMontantTotal(fraisScolarite.getMontantTotal());
        response.setNombreEtudiants(fraisScolarite.getEtudiants()!=null?fraisScolarite.getEtudiants().size():0);
        return response;
    }

    /**
     *Convertir Etudiant en EtudiantDetailResponse
     */
    public static EtudiantDetailResponse toEtudiantDetailResponse(Etudiant etudiant, BigDecimal totalPaye) {
        EtudiantDetailResponse response = new EtudiantDetailResponse();
        response.setId(etudiant.getId());
        response.setMatricule(etudiant.getMatricule());
        response.setNom(etudiant.getNom());
        response.setPrenom(etudiant.getPrenom());
        response.setEmail(etudiant.getEmail());
        response.setAnnee(etudiant.getFraisScolarite().getAnnee());
        response.setMontantTotal(etudiant.getFraisScolarite().getMontantTotal());
        response.setTotalPaye(totalPaye);
        response.setResteAPayer(response.getMontantTotal().subtract(totalPaye));
        response.setEtatFinancier(
                calculerEtatFinancier(response.getResteAPayer())
        );

        response.setNombrePaiements(etudiant.getPaiements()!=null?etudiant.getPaiements().size():0);
        response.setPaiements(toPaiementsResponse(etudiant.getPaiements()));
        return response;
    }
    public static EtudiantListResponse toEtudiantListResponse(Etudiant etudiant, BigDecimal totalPaye) {
        EtudiantListResponse response = new EtudiantListResponse();
        response.setId(etudiant.getId());
        response.setMatricule(etudiant.getMatricule());
        response.setNom(etudiant.getNom());
        response.setPrenom(etudiant.getPrenom());
        response.setEmail(etudiant.getEmail());
        response.setAnnee(etudiant.getFraisScolarite().getAnnee());
        response.setMontantTotal(etudiant.getFraisScolarite().getMontantTotal());
        response.setTotalPaye(totalPaye);
        response.setResteAPayer(response.getMontantTotal().subtract(totalPaye));
        response.setEtatFinancier(
                calculerEtatFinancier(response.getResteAPayer())
        );

        return response;
    }
    public static EtudiantRetardResponse toEtudiantRetardResponse(Etudiant etudiant, BigDecimal totalPaye) {
        EtudiantRetardResponse response = new EtudiantRetardResponse();
        response.setId(etudiant.getId());
        response.setMatricule(etudiant.getMatricule());
        response.setNom(etudiant.getNom());
        response.setPrenom(etudiant.getPrenom());
        response.setAnnee(etudiant.getFraisScolarite().getAnnee());
        response.setMontantTotal(etudiant.getFraisScolarite().getMontantTotal());
        response.setTotalPaye(totalPaye);
        response.setResteAPayer(response.getMontantTotal().subtract(totalPaye));
        response.setNombrePaiements(etudiant.getPaiements()!=null?etudiant.getPaiements().size():0);
        return response;
    }
    public static SituationFinanciereResponse toSituationFinanciereResponse(Etudiant etudiant, BigDecimal totalPaye) {
        SituationFinanciereResponse response = new SituationFinanciereResponse();
        response.setMatricule(etudiant.getMatricule());
        response.setNom(etudiant.getNom());
        response.setPrenom(etudiant.getPrenom());
        response.setAnnee(etudiant.getFraisScolarite().getAnnee());
        response.setMontantTotal(etudiant.getFraisScolarite().getMontantTotal());
        response.setTotalPaye(totalPaye);
        response.setResteAPayer(response.getMontantTotal().subtract(totalPaye));
        response.setEtatFinancier(
                calculerEtatFinancier(response.getResteAPayer())
        );

        response.setHistoriquePaiements(toPaiementsHistoriqueDto(etudiant.getPaiements()));
        return response;
    }

}
