package com.sonabhy.fleet.config;

import com.sonabhy.fleet.repositories.UtilisateurRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity
public class SecurityConfig {

    private final UtilisateurRepository utilisateurRepository;
    private final AuthenticationConfiguration authenticationConfiguration;

    @org.springframework.beans.factory.annotation.Autowired
    @org.springframework.context.annotation.Lazy
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(UtilisateurRepository utilisateurRepository,
                          AuthenticationConfiguration authenticationConfiguration) {
        this.utilisateurRepository = utilisateurRepository;
        this.authenticationConfiguration = authenticationConfiguration;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // 1. Endpoints publics (Authentification, Erreurs, Ressources statiques)
                .requestMatchers(
                    new AntPathRequestMatcher("/api/auth/**"),
                    new AntPathRequestMatcher("/api/test/**"),
                    new AntPathRequestMatcher("/login"),
                    new AntPathRequestMatcher("/error"),
                    new AntPathRequestMatcher("/resources/**")
                ).permitAll()

                // 2. Accès Système GPS (Synchronisation temps réel, kilométrage, excès de vitesse)
                .requestMatchers(
                    new AntPathRequestMatcher("/api/gps/**")
                ).hasAnyRole("GPS", "ADMIN")

                // 3. Accès Gestionnaire de Parc
                .requestMatchers(
                    new AntPathRequestMatcher("/api/vehicules/**"),
                    new AntPathRequestMatcher("/api/entretiens/**"),
                    new AntPathRequestMatcher("/api/statistiques/**")
                ).hasAnyRole("GESTIONNAIRE", "ADMIN")

                // 4. Accès Missions, Tâches et Chauffeurs pour les acteurs autorisés
                .requestMatchers(
                    new AntPathRequestMatcher("/api/missions/**"),
                    new AntPathRequestMatcher("/api/taches/**"),
                    new AntPathRequestMatcher("/api/chauffeurs/**")
                ).hasAnyRole("CHAUFFEUR", "GESTIONNAIRE", "ADMIN")

                // 5. Accès Administrateur uniquement (Paramètres globaux, gestion des comptes utilisateurs)
                .requestMatchers(
                    new AntPathRequestMatcher("/api/admin/**"),
                    new AntPathRequestMatcher("/api/utilisateurs"),
                    new AntPathRequestMatcher("/api/utilisateurs/**")
                ).hasRole("ADMIN")

                // Tout le reste nécessite une authentification
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable());

        return http.build();
    }

    /**
     * Va chercher l'utilisateur dans la table de la base de données.
     * Convertit l'enum du rôle en String compréhensible par Spring Security.
     */
    @Bean
    public UserDetailsService userDetailsService() {
        return email -> utilisateurRepository.findByEmail(email)
            .map(u -> User.withUsername(u.getEmail())
                .password(u.getPassword())
                .roles(u.getRole()) // u.getRole() renvoie déjà un String, pas besoin de .name() !
                .build())
            .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé avec l'email : " + email));
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager() throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(
            "http://localhost:3000",
            "http://127.0.0.1:3000",
            "http://localhost:3001",
            "http://127.0.0.1:3001",
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setExposedHeaders(List.of("Authorization"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}