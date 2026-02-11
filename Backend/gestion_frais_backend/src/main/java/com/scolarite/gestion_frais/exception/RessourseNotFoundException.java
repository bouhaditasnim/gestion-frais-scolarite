package com.scolarite.gestion_frais.exception;

/**
 * Exception levée quand une ressource n'est pas trouvée
 * Code HTTP : 404 NOT FOUND
 */
public class RessourseNotFoundException extends RuntimeException {
    public RessourseNotFoundException(String message) {
        super(message);
    }

    /**
     * Constructeur avec format automatique
     *
     * @param ressourceName Nom de la ressource
     * @param fieldName Nom du champ
     * @param fieldValue Valeur du champ
     */
    public RessourseNotFoundException(String ressourceName,String fieldName,Object fieldValue) {
        super(String.format("%s non trouvé(e) avec %s : %s", ressourceName, fieldName, fieldValue));
    }


}
