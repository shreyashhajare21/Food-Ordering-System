package com.shreyash.GoFood.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class CorsConfig {

    @Bean
    public org.springframework.web.cors.CorsConfigurationSource corsConfigurationSource() {

        // Create CORS configuration
        CorsConfiguration configuration = new CorsConfiguration();

        // Set allowed origins (frontend URL)
        configuration.setAllowedOrigins(java.util.List.of("http://localhost:3000"));

        // Set allowed HTTP methods
        configuration.setAllowedMethods(java.util.List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Allow all headers
        configuration.setAllowedHeaders(java.util.List.of("*"));

        // Allow credentials (cookies, etc.)
        configuration.setAllowCredentials(true);

        // Register CORS configuration to all paths
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}