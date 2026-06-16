package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Utilisateur;
import com.sonabhy.fleet.repositories.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/utilisateurs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UtilisateurController {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * GET /api/utilisateurs
     * Récupère la liste de tous les utilisateurs (ADMIN uniquement)
     */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllUtilisateurs() {
        try {
            List<Utilisateur> utilisateurs = utilisateurRepository.findAll();
            List<Map<String, Object>> response = utilisateurs.stream()
                .map(u -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", u.getId());
                    map.put("email", u.getEmail());
                    map.put("role", u.getRole());
                    map.put("created_at", u.getId()); // Placeholder si pas de created_at
                    return map;
                })
                .collect(Collectors.toList());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur: " + e.getMessage());
        }
    }

    /**
     * POST /api/utilisateurs
     * Crée un nouvel utilisateur (ADMIN uniquement)
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createUtilisateur(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String password = request.get("password");
            String role = request.get("role");

            if (email == null || password == null || role == null) {
                return ResponseEntity.badRequest().body("Email, password et role sont requis");
            }

            // Vérifier si l'utilisateur existe déjà
            if (utilisateurRepository.findByEmail(email).isPresent()) {
                return ResponseEntity.badRequest().body("Cet email existe déjà");
            }

            // Créer le nouvel utilisateur
            Utilisateur utilisateur = new Utilisateur();
            utilisateur.setEmail(email);
            utilisateur.setPassword(passwordEncoder.encode(password));
            utilisateur.setRole(role.toUpperCase());

            Utilisateur saved = utilisateurRepository.save(utilisateur);

            Map<String, Object> response = new HashMap<>();
            response.put("id", saved.getId());
            response.put("email", saved.getEmail());
            response.put("role", saved.getRole());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur création utilisateur: " + e.getMessage());
        }
    }

    /**
     * DELETE /api/utilisateurs/{id}
     * Supprime un utilisateur (ADMIN uniquement)
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteUtilisateur(@PathVariable Long id) {
        try {
            if (!utilisateurRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            utilisateurRepository.deleteById(id);
            return ResponseEntity.ok("Utilisateur supprimé avec succès");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur suppression: " + e.getMessage());
        }
    }

    /**
     * PUT /api/utilisateurs/{id}
     * Met à jour un utilisateur (ADMIN uniquement)
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateUtilisateur(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            return utilisateurRepository.findById(id)
                .map(utilisateur -> {
                    if (request.get("email") != null) {
                        utilisateur.setEmail(request.get("email"));
                    }
                    if (request.get("password") != null) {
                        utilisateur.setPassword(passwordEncoder.encode(request.get("password")));
                    }
                    if (request.get("role") != null) {
                        utilisateur.setRole(request.get("role").toUpperCase());
                    }
                    Utilisateur updated = utilisateurRepository.save(utilisateur);
                    
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", updated.getId());
                    response.put("email", updated.getEmail());
                    response.put("role", updated.getRole());
                    return ResponseEntity.ok(response);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erreur mise à jour: " + e.getMessage());
        }
    }
}
