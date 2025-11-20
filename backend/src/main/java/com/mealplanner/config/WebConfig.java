package com.mealplanner.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Configuration class to enable Cross-Origin Resource Sharing (CORS) and 
 * define utility beans like RestTemplate.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // Allow requests from the local development port of the React/Vite frontend
        registry.addMapping("/api/v1/**")
                .allowedOrigins("http://localhost:5173") // Adjust this if your frontend runs on a different port
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
    
    /**
     * Defines a RestTemplate bean for performing external HTTP requests.
     * This fixes the 'No qualifying bean of type RestTemplate' error.
     */
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}