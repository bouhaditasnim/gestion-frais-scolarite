package com.scolarite.gestion_frais.exception;

import java.math.BigDecimal;

/**
 * Exception levée quand le montant du paiement dépasse le reste à payer
 * Code HTTP : 400 BAD REQUEST
 */
public class InsufficientPaiementEsception extends RuntimeException {
    public InsufficientPaiementEsception(String message) {
        super(message);
    }

    /**
     * Constructeur avec calcul automatique du message
     * @param montantPaiement Montant que l'utilisateur tente de payer
     * @param resteAPayer Montant réellement dû
     */
    public InsufficientPaiementEsception(BigDecimal montantPaiement,BigDecimal resteAPayer) {
        super(String.format("Le montant du paiement (%.2f DT) dépasse le reste à payer (%.2f DT)",montantPaiement,resteAPayer));
    }
}
