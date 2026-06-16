package com.sonabhy.fleet;

import com.sonabhy.fleet.models.Utilisateur;
import com.sonabhy.fleet.repositories.UtilisateurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class FleetApplication {

    public static void main(String[] args) {
        SpringApplication.run(FleetApplication.class, args);
    }

    /**
     * Ce Bean s'exécute au démarrage de l'application.
     * Il permet de créer un utilisateur par défaut pour tester le login.
     */
    @Bean
    CommandLineRunner start(UtilisateurRepository repo, PasswordEncoder encoder) {
        return args -> {
            // On vérifie si l'admin existe déjà dans la base de la SONABHY pour ne pas le recréer
            if (repo.findByEmail("admin@sonabhy.bf").isEmpty()) {
                Utilisateur admin = new Utilisateur();
                admin.setEmail("admin@sonabhy.bf");
                
                // Très important : on encode le mot de passe avant de l'enregistrer
                admin.setPassword(encoder.encode("123456")); 
                admin.setRole("ADMIN");
                
                repo.save(admin);
                
                System.out.println("----------------------------------------------");
                System.out.println("SUCCÈS : Compte admin créé !");
                System.out.println("Email : admin@sonabhy.bf");
                System.out.println("Password : 123456");
                System.out.println("----------------------------------------------");
            }

            if (repo.findByEmail("gestionnaire@sonabhy.bf").isEmpty()) {
                Utilisateur gestionnaire = new Utilisateur();
                gestionnaire.setEmail("gestionnaire@sonabhy.bf");
                gestionnaire.setPassword(encoder.encode("123456"));
                gestionnaire.setRole("GESTIONNAIRE");
                repo.save(gestionnaire);

                System.out.println("----------------------------------------------");
                System.out.println("SUCCÈS : Compte gestionnaire créé !");
                System.out.println("Email : gestionnaire@sonabhy.bf");
                System.out.println("Password : 123456");
                System.out.println("----------------------------------------------");
            }

            if (repo.findByEmail("chauffeur@sonabhy.bf").isEmpty()) {
                Utilisateur chauffeur = new Utilisateur();
                chauffeur.setEmail("chauffeur@sonabhy.bf");
                chauffeur.setPassword(encoder.encode("123456"));
                chauffeur.setRole("CHAUFFEUR");
                repo.save(chauffeur);

                System.out.println("----------------------------------------------");
                System.out.println("SUCCÈS : Compte chauffeur créé !");
                System.out.println("Email : chauffeur@sonabhy.bf");
                System.out.println("Password : 123456");
                System.out.println("----------------------------------------------");
            }
        };
    }
}