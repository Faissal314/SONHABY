package com.sonabhy.fleet.models;

import jakarta.persistence.*;
import java.time.LocalDate;

/**
 * Entité représentant les opérations de maintenance effectuées sur les véhicules
 * du parc de la SONABHY.
 */
@Entity
@Table(name = "entretiens")
public class Entretien {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_entretien")
    private Long id_entretien;

    @Column(name = "type_entretien", nullable = false)
    private String type_entretien; // Ex: Vidange, Réparation moteur, Pneumatiques

    @Column(name = "date_entretien", nullable = false)
    private LocalDate date_entretien;

    @Column(name = "cout_entretien")
    private Double cout_entretien;

    @Column(name = "prestataires")
    private String prestataires; // Le garage ou l'atelier mécanique

    /**
     * Liaison avec le véhicule concerné.
     * La colonne 'id_vehicule' en base servira de clé étrangère.
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_vehicule", nullable = false)
    private Vehicule vehicule;

    // Constructeur par défaut obligatoire pour JPA
    public Entretien() {
    }

    // Constructeur complet (utile pour tes tests)
    public Entretien(String type_entretien, LocalDate date_entretien, Double cout_entretien, String prestataires, Vehicule vehicule) {
        this.type_entretien = type_entretien;
        this.date_entretien = date_entretien;
        this.cout_entretien = cout_entretien;
        this.prestataires = prestataires;
        this.vehicule = vehicule;
    }

    // --- GETTERS ET SETTERS ---

    public Long getId_entretien() {
        return id_entretien;
    }

    public void setId_entretien(Long id_entretien) {
        this.id_entretien = id_entretien;
    }

    public String getType_entretien() {
        return type_entretien;
    }

    public void setType_entretien(String type_entretien) {
        this.type_entretien = type_entretien;
    }

    public LocalDate getDate_entretien() {
        return date_entretien;
    }

    public void setDate_entretien(LocalDate date_entretien) {
        this.date_entretien = date_entretien;
    }

    public Double getCout_entretien() {
        return cout_entretien;
    }

    public void setCout_entretien(Double cout_entretien) {
        this.cout_entretien = cout_entretien;
    }

    public String getPrestataires() {
        return prestataires;
    }

    public void setPrestataires(String prestataires) {
        this.prestataires = prestataires;
    }

    public Vehicule getVehicule() {
        return vehicule;
    }

    public void setVehicule(Vehicule vehicule) {
        this.vehicule = vehicule;
    }
}