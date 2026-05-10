package com.sonabhy.fleet.models;

import jakarta.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "vehicules")
public class Vehicule {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_vehicule")
    private Long id_vehicule;

    @Column(nullable = false, unique = true)
    private String immatriculation;

    private String marque;
    private String modele;
    
    private Double kilometrage = 0.0; // Initialisation par défaut
    
    @Column(name = "statut")
    private String statut; 

    @Column(name = "type_moteur")
    private String type_moteur;

    @OneToMany(mappedBy = "vehicule", cascade = CascadeType.ALL)
    @JsonIgnore 
    private List<Mission> missions;

    @OneToMany(mappedBy = "vehicule", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Entretien> entretiens;

    // --- CONSTRUCTEURS ---
    public Vehicule() {}

    // --- LOGIQUE DE VALIDATION (CALLBACKS JPA) ---
    @PrePersist
    @PreUpdate
    public void validateKilometrage() {
        if (this.kilometrage == null) {
            this.kilometrage = 0.0;
        }
    }

    // --- GETTERS ET SETTERS ---
    public Long getId_vehicule() { return id_vehicule; }
    public void setId_vehicule(Long id_vehicule) { this.id_vehicule = id_vehicule; }

    public String getImmatriculation() { return immatriculation; }
    public void setImmatriculation(String immatriculation) { this.immatriculation = immatriculation; }

    public String getMarque() { return marque; }
    public void setMarque(String marque) { this.marque = marque; }

    public String getModele() { return modele; }
    public void setModele(String modele) { this.modele = modele; }

    public Double getKilometrage() { return kilometrage; }
    public void setKilometrage(Double kilometrage) { this.kilometrage = kilometrage; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public String getType_moteur() { return type_moteur; }
    public void setType_moteur(String type_moteur) { this.type_moteur = type_moteur; }

    public List<Mission> getMissions() { return missions; }
    public void setMissions(List<Mission> missions) { this.missions = missions; }

    public List<Entretien> getEntretiens() { return entretiens; }
    public void setEntretiens(List<Entretien> entretiens) { this.entretiens = entretiens; }
}