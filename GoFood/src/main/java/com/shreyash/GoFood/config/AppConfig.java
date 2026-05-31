package com.shreyash.GoFood.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class AppConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http,
                                                   JwtTokenValidator jwtTokenValidator) throws Exception {

        // Enable CORS
        http
                .cors(cors -> {})   // ✅ Enable CORS here
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .csrf(csrf -> csrf.disable())  // Disable CSRF as you are using JWT
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/**").permitAll()  // Allow public endpoints
                        .requestMatchers("/api/admin/**")
                        .hasAnyAuthority("ROLE_RESTAURANT_OWNER", "ADMIN")  // Role-based access
                        .requestMatchers("/api/**").authenticated()  // Require authentication for other endpoints
                        .anyRequest().permitAll()  // Allow other requests without authentication
                )
                .addFilterBefore(jwtTokenValidator, UsernamePasswordAuthenticationFilter.class);  // JWT filter

        return http.build();
    }

    // Your existing JwtTokenValidator bean
    @Bean
    public JwtTokenValidator jwtTokenValidator() {
        return new JwtTokenValidator();
    }

    // Password encoder bean (already defined in your code)
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}