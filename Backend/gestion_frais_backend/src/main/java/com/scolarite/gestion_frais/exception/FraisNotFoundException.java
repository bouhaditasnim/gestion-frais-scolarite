package com.scolarite.gestion_frais.exception;

/**
 * Exception levée quand les frais de scolarité n'existent pas
 * Code HTTP : 404 NOT FOUND
 */
public class FraisNotFoundException extends RuntimeException {
    public FraisNotFoundException(String message) {
        super(message);
    }
    public FraisNotFoundException(Integer annee) {
        super("Aucun frais de scolarité défini pour l'année : " + annee);
    }
}
