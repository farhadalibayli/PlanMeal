// In c:\Users\ASUS\Desktop\Plan-meal\backend\src\main\java\com\mealplanner\EdamamService.java
package com.mealplanner;

import com.mealplanner.dto.HitDTO;
import com.mealplanner.dto.RecipeDTO;
import com.mealplanner.dto.RecipeSearchResponseDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EdamamService {

    private static final Logger logger = LoggerFactory.getLogger(EdamamService.class);
    private final RestTemplate restTemplate;

    @Value("${edamam.api.url}")
    private String apiUrl;

    @Value("${edamam.api.id}")
    private String appId;

    @Value("${edamam.api.key}")
    private String appKey;

    @Value("${edamam.api.user-id}")
    private String userId;

    public EdamamService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
        logger.info("EdamamService Initialized. API URL: {}", apiUrl);
    }

    public List<RecipeDTO> getRecipes(String query) {
        return getRecipesFromEdamam(query);
    }

    // Changed from private to package-private (no access modifier)
    List<RecipeDTO> getRecipesFromEdamam(String query) {
        logger.info("Attempting Edamam API call for query: {}", query);
        
        String url = UriComponentsBuilder.fromUriString(apiUrl)
                .queryParam("type", "public")
                .queryParam("q", query)
                .queryParam("app_id", appId)
                .queryParam("app_key", appKey)
                .queryParam("random", "true")
                .queryParam("field", "label")
                .queryParam("field", "image")
                .queryParam("field", "url")
                .queryParam("field", "ingredientLines")
                .toUriString();

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("Edamam-Account-User", userId);
            HttpEntity<String> entity = new HttpEntity<>(headers);

            ResponseEntity<RecipeSearchResponseDTO> responseEntity = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    RecipeSearchResponseDTO.class
            );

            RecipeSearchResponseDTO response = responseEntity.getBody();

            if (response == null || response.getHits() == null) {
                logger.warn("Edamam API returned a null or empty response.");
                return Collections.emptyList();
            }
            
            logger.info("Successfully received {} recipes from Edamam.", response.getHits().size());
            
            return response.getHits().stream()
                    .map(HitDTO::getRecipe)
                    .collect(Collectors.toList());

        } catch (Exception e) {
            logger.error("CRITICAL: Edamam API call failed. Check application.properties (API ID/Key/User-ID) and network connectivity.", e);
            return Collections.emptyList(); 
        }
    }
}