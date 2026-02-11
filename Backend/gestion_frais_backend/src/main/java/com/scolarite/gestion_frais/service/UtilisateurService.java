package com.scolarite.gestion_frais.service;

import com.scolarite.gestion_frais.exception.BadRequestException;
import com.scolarite.gestion_frais.exception.RessourseNotFoundException;
import com.scolarite.gestion_frais.model.Utilisateur;
import com.scolarite.gestion_frais.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor // pour
@Transactional
public class UtilisateurService {
    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    /**
     * Authentification d'un utilisateur
     * @param email Email de l'utilisateur
     * @param password
     * mot de passe de l'utilisateur
     * @return l'utilisateur si email et mot de passe sont correcte
     * @throws BadRequestException si email et/ou mot de passe dont incorrecte
     */
    public Utilisateur authenticate(String email, String password) {
        Optional<Utilisateur> utilisateur = utilisateurRepository.findByEmail(email);
        if(utilisateur.isEmpty() || !utilisateur.get().getMotDePasse().equals(password)) {
            throw new BadRequestException("Email et/ou mot de passe incorrect");
        }
        return utilisateur.get();
    }

    /**
     * Récupérer un utilisateur par son email
     * @param email
     * @return utilisateur par email passé en parametre
     */
    public Utilisateur findByEmail(String email) {
        return this.utilisateurRepository.findByEmail(email).orElseThrow(()->new RessourseNotFoundException("Utilisateur","email",email));
    }
}
