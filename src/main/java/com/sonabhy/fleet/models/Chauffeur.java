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
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private String prenom;

    @Column(name = "telephone") 
    private String telephone;

    @Column(name = "num_permis", unique = true)
    private String num_permis;

    // CORRECTION : Ajout du CascadeType.REMOVE pour éviter l'erreur 500 de contrainte SQL
    @OneToMany(mappedBy = "chauffeur", cascade = CascadeType.REMOVE, orphanRemoval = true)
    @JsonIgnore
    private List<Mission> missions;

    public Chauffeur() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    @Transient
    public String getNomComplet() { 
        return (nom != null ? nom : "") + " " + (prenom != null ? prenom : ""); 
    }
}