// In c:\Users\ASUS\Desktop\Plan-meal\backend\src\main\java\com\mealplanner\RecipeController.java
package com.mealplanner;

import com.mealplanner.dto.RecipeDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:5173")
public class RecipeController {

    private static final Logger logger = LoggerFactory.getLogger(RecipeController.class);
    private final EdamamService edamamService;

    public RecipeController(EdamamService edamamService) {
        this.edamamService = edamamService;
    }

    @GetMapping
    public List<RecipeDTO> getRecipes(@RequestParam(required = false) String query) {
        String searchQuery = (query == null || query.trim().isEmpty()) ? "healthy" : query;
        logger.info("Received request to get recipes with query: {}", searchQuery);
        return edamamService.getRecipes(searchQuery);
    }
}