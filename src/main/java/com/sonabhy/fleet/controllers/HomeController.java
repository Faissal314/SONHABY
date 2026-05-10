package com.sonabhy.fleet.controllers; // Résout l'erreur "declared package does not match"

import org.springframework.web.bind.annotation.GetMapping; // Résout l'erreur "GetMapping cannot be resolved"
import org.springframework.web.bind.annotation.RestController; // Résout l'erreur "RestController cannot be resolved"

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Bienvenue sur l'application G-Parc de la SONABHY ! L'authentification fonctionne.";
    }
}