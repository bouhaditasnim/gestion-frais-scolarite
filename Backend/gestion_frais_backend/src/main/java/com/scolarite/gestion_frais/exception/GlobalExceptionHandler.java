package com.scolarite.gestion_frais.exception;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * une classe centrale qui permet de gérer toutes les exceptions
 */
@RestControllerAdvice
public class GlobalExceptionHandler {
    /**
     * Gestion de ResourceNotFoundException
     * Code HTTP : 404 NOT FOUND
     */
    @ExceptionHandler(RessourseNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleRessourseNotFoundException(RessourseNotFoundException ex, HttpServletRequest request){
        ErrorResponse error=new ErrorResponse(HttpStatus.NOT_FOUND.value(), "Ressource non trouvé",request.getRequestURI(),ex.getMessage());

        return new ResponseEntity<>(error,HttpStatus.NOT_FOUND);
    }

    /**
     * Gestion de BadRequestException
     * Code HTTP : 400 BAD REQUEST
     */
    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ErrorResponse> handleBadRequestException(BadRequestException ex, HttpServletRequest request){
        ErrorResponse error=new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "Requête invalide",request.getRequestURI(),ex.getMessage());

        return new ResponseEntity<>(error,HttpStatus.BAD_REQUEST);
    }

    /**
     * Gestion de InsufficientPaymentException
     * Code HTTP : 400 BAD REQUEST
     */
    @ExceptionHandler(InsufficientPaiementEsception.class)
    public ResponseEntity<ErrorResponse> handleInsufficientPaiementEsception(InsufficientPaiementEsception ex, HttpServletRequest request){
        ErrorResponse error=new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "Paiement invalide",request.getRequestURI(),ex.getMessage());

        return new ResponseEntity<>(error,HttpStatus.BAD_REQUEST);
    }
    /**
     * Gestion de FraisNotFoundException
     * Code HTTP : 404 NOT FOUND
     */
    @ExceptionHandler(FraisNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleFraisNotFoundException(RessourseNotFoundException ex, HttpServletRequest request){
        ErrorResponse error=new ErrorResponse(HttpStatus.NOT_FOUND.value(), "Frais non trouvé",request.getRequestURI(),ex.getMessage());

        return new ResponseEntity<>(error,HttpStatus.NOT_FOUND);
    }

    /**
     * Gestion de IllegalArgumentException et IllegalStateException
     * Code HTTP : 400 BAD REQUEST
     */
    @ExceptionHandler({IllegalArgumentException.class, IllegalStateException.class})
    public ResponseEntity<ErrorResponse> handleIllegalExceptions(
            RuntimeException ex,
            HttpServletRequest request) {

        ErrorResponse error = new ErrorResponse(
                HttpStatus.BAD_REQUEST.value(),
                "Erreur de validation",
                ex.getMessage(),
                request.getRequestURI()
        );

        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    /**
     * Gestion de toutes les autres exceptions
     * Code HTTP : 500 INTERNAL SERVER ERROR
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGlobalException(
            Exception ex,
            HttpServletRequest request) {

        ErrorResponse error = new ErrorResponse(
                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                "Erreur serveur",
                ex.getMessage(),
                request.getRequestURI()
        );

        ex.printStackTrace();

        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }

}
