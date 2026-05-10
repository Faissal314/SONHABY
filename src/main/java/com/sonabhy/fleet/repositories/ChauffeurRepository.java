package com.sonabhy.fleet.repositories;

import com.sonabhy.fleet.models.Chauffeur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChauffeurRepository extends JpaRepository<Chauffeur, Long> {
    // Cette interface permet de faire : save(), findAll(), findById(), delete()
}