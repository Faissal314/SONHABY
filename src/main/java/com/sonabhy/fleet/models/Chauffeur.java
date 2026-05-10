package com.sonabhy.fleet.models;

import jakarta.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "chauffeurs")
public class Chauffeur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_chauffeur")
    private Long id_chauffeur;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    private String telephone;

    @Column(name = "num_permis", unique = true)
    private String num_permis;

    // Relation inverse : Un chauffeur peut avoir plusieurs missions
    @OneToMany(mappedBy = "chauffeur")
    @JsonIgnore
    private List<Mission> missions;

    // Constructeur vide (Obligatoire pour JPA)
    public Chauffeur() {}

    // Getters et Setters standards
    public Long getId_chauffeur() { return id_chauffeur; }
    public void setId_chauffeur(Long id_chauffeur) { this.id_chauffeur = id_chauffeur; }

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }

    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }

    public String getTelephone() { return telephone; }
    public void setTelephone(String telephone) { this.telephone = telephone; }

    public String getNum_permis() { return num_permis; }
    public void setNum_permis(String num_permis) { this.num_permis = num_permis; }

    public List<Mission> getMissions() { return missions; }
    public void setMissions(List<Mission> missions) { this.missions = missions; }

    // Ta méthode utilitaire personnalisée
    public String getNomComplet() { 
        return (nom != null ? nom : "") + " " + (prenom != null ? prenom : ""); 
    }
}