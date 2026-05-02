package com.sonabhy.fleet.services;

import org.springframework.stereotype.Service;

@Service
public class GpsService {

    private final double LIMITE_VITESSE = 80.0; // Limite pour la SONABHY

    // Méthode pour vérifier l'excès de vitesse
    public boolean estEnExces(double vitesseActuelle) {
        return vitesseActuelle > LIMITE_VITESSE;
    }

    // Méthode pour calculer la distance entre deux points GPS (Haversine formula)
    public double calculerDistance(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371; // Rayon de la terre en km
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}