package com.sonabhy.fleet.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "missions")
public class Mission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_mission")
    private Long id;

    private String destination;
    
    @Column(name = "date_depart")
    private String date_depart;
    
    @Column(name = "date_retour")
    private String date_retour;
    
    @Column(name = "objet_mission")
    private String objet_mission;
    
    @Column(name = "liste_passager")
    private String liste_passager;

    @Column(name = "statut")
    private String statut;

    @Column(name = "type_mission")
    private String type_mission;

    @Column(name = "direction")
    private String direction;

    @Column(name = "num_ordre")
    private String num_ordre;

    @Column(name = "mois")
    private String mois;

    @Column(name = "annee")
    private String annee;

    @ManyToOne
    @JoinColumn(name = "id_vehicule", nullable = false)
    private Vehicule vehicule;

    @ManyToOne
    @JoinColumn(name = "id_chauffeur", nullable = false)
    private Chauffeur chauffeur;

    public Mission() {}

    // ==========================================
    // GETTERS ET SETTERS MAILLÉS POUR LE JSON
    // ==========================================

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    @JsonProperty("date_depart")
    public String getDate_depart() { return date_depart; }
    public void setDate_depart(String date_depart) { this.date_depart = date_depart; }

    @JsonProperty("date_retour")
    public String getDate_retour() { return date_retour; }
    public void setDate_retour(String date_retour) { this.date_retour = date_retour; }

    @JsonProperty("objet_mission")
    public String getObjet_mission() { return objet_mission; }
    public void setObjet_mission(String objet_mission) { this.objet_mission = objet_mission; }

    @JsonProperty("liste_passager")
    public String getListe_passager() { return liste_passager; }
    public void setListe_passager(String liste_passager) { this.liste_passager = liste_passager; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    @JsonProperty("type_mission")
    public String getType_mission() { return type_mission; }
    public void setType_mission(String type_mission) { this.type_mission = type_mission; }

    public String getDirection() { return direction; }
    public void setDirection(String direction) { this.direction = direction; }

    @JsonProperty("num_ordre")
    public String getNum_ordre() { return num_ordre; }
    public void setNum_ordre(String num_ordre) { this.num_ordre = num_ordre; }

    public String getMois() { return mois; }
    public void setMois(String mois) { this.mois = mois; }

    public String getAnnee() { return annee; }
    public void setAnnee(String annee) { this.annee = annee; }

    public Vehicule getVehicule() { return vehicule; }
    public void setVehicule(Vehicule vehicule) { this.vehicule = vehicule; }

    public Chauffeur getChauffeur() { return chauffeur; }
    public void setChauffeur(Chauffeur chauffeur) { this.chauffeur = chauffeur; }
}