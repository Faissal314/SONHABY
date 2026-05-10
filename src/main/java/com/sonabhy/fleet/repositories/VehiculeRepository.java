package com.sonabhy.fleet.repositories;

import com.sonabhy.fleet.models.Vehicule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VehiculeRepository extends JpaRepository<Vehicule, Long> {
    // JpaRepository contient déjà toutes les méthodes : save, findById, delete, etc.
}