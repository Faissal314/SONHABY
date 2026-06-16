package com.sonabhy.fleet.models;

import jakarta.persistence.*;

// Déclaration de l'enum directement accessible
enum ERole {
    ADMIN,
    GESTIONNAIRE,
    CHAUFFEUR
}

@Entity
@Table(name = "roles")
public class RoleEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Enumerated(EnumType.STRING)
    @Column(length = 30, unique = true, nullable = false)
    private ERole nom;

    // Constructeur par défaut
    public RoleEntity() {
    }

    // Constructeur avec paramètres
    public RoleEntity(ERole nom) {
        this.nom = nom;
    }

    // Getters et Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public ERole getNom() {
        return nom;
    }

    public void setNom(ERole nom) {
        this.nom = nom;
    }
}