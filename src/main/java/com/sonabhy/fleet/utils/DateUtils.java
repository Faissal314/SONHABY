package com.sonabhy.fleet.utils;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class DateUtils {
    private static final String DATE_FORMAT = "dd/MM/yyyy HH:mm";

    // Formate la date pour l'affichage (ex: pour les rapports de mission)
    public static String formatLocalDateTime(LocalDateTime dateTime) {
        if (dateTime == null) return "";
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern(DATE_FORMAT);
        return dateTime.format(formatter);
    }
}