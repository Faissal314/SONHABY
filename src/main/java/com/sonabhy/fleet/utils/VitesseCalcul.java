package com.sonabhy.fleet.utils;

public class VitesseCalcul {

    // Rayon de la Terre en kilomètres pour le calcul de distance
    private static final double EARTH_RADIUS = 6371;

    /**
     * Implémentation de la méthode +Calculer_distance() de ton diagramme.
     * Utilise la formule de Haversine pour calculer la distance entre deux coordonnées GPS.
     */
    public static double calculerDistance(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
                   
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return EARTH_RADIUS * c; // Distance en km
    }

    /**
     * Calcule la vitesse en km/h à partir de la distance et du temps écoulé.
     */
    public static double calculerVitesse(double distanceKm, double tempsHeures) {
        if (tempsHeures <= 0) return 0;
        return distanceKm / tempsHeures;
    }
}