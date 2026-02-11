package com.scolarite.gestion_frais.controller;

import com.scolarite.gestion_frais.dto.DtoMapper;
import com.scolarite.gestion_frais.dto.LoginRequest;
import com.scolarite.gestion_frais.dto.LoginResponse;
import com.scolarite.gestion_frais.model.Utilisateur;
import com.scolarite.gestion_frais.security.JwtService;
import com.scolarite.gestion_frais.service.UtilisateurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class AuthController {

    private final UtilisateurService utilisateurService;
    private final JwtService jwtService;

    /**
     * Authentifier un utilisateur et retourner un JWT
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        // Authentifier
        Utilisateur utilisateur = utilisateurService.authenticate(
                request.getEmail(),
                request.getPassword()
        );

        // Générer le token JWT
        String token = jwtService.generateToken(
                utilisateur.getEmail(),
                utilisateur.getRole().name(),
                utilisateur.getId()
        );

        // Retourner la réponse avec le token
        LoginResponse response = DtoMapper.toLoginResponse(utilisateur, token);
        return ResponseEntity.ok(response);
    }
}