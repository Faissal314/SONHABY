package com.sonabhy.fleet.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "missions")
public class Mission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_mission")
    private Long id_mission;

    private String destination;
    
    @Column(name = "date_depart")
    private LocalDateTime date_depart;
    
    @Column(name = "date_retour")
    private LocalDateTime date_retour;
    
    @Column(name = "objet_mission")
    private String objet_mission;
    
    @Column(name = "liste_passager")
    private String liste_passager;

    // La liaison avec Vehicule (Correction : nom de la colonne de jointure)
    @ManyToOne
    @JoinColumn(name = "id_vehicule", nullable = false)
    private Vehicule vehicule;

    // La liaison avec Chauffeur
    @ManyToOne
    @JoinColumn(name = "id_chauffeur", nullable = false)
    private Chauffeur chauffeur;

    // Constructeur vide (Obligatoire)
    public Mission() {}

    // Getters et Setters complets
    public Long getId_mission() { return id_mission; }
    public void setId_mission(Long id_mission) { this.id_mission = id_mission; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public LocalDateTime getDate_depart() { return date_depart; }
    public void setDate_depart(LocalDateTime date_depart) { this.date_depart = date_depart; }

    public LocalDateTime getDate_retour() { return date_retour; }
    public void setDate_retour(LocalDateTime date_retour) { this.date_retour = date_retour; }

    public String getObjet_mission() { return objet_mission; }
    public void setObjet_mission(String objet_mission) { this.objet_mission = objet_mission; }

    public String getListe_passager() { return liste_passager; }
    public void setListe_passager(String liste_passager) { this.liste_passager = liste_passager; }

    public Vehicule getVehicule() { return vehicule; }
    public void setVehicule(Vehicule vehicule) { this.vehicule = vehicule; }

    public Chauffeur getChauffeur() { return chauffeur; }
    public void setChauffeur(Chauffeur chauffeur) { this.chauffeur = chauffeur; }
}