package com.scolarite.gestion_frais.exception;

/**
 * Exception levée quand la requête est invalide
 * Code HTTP : 400 BAD REQUEST
 */
public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
