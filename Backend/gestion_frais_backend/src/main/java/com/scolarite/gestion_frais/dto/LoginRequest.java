package com.scolarite.gestion_frais.dto;


import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginRequest {

    @Email(message="L'email doit etre valide")
    @NotBlank(message="L'email est obligatoire")
    private String email;

    @NotBlank(message="Le mot de passe est obligatoire")
    private String password;
}

