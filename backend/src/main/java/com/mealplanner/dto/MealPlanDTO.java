package com.mealplanner.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * Data Transfer Object for a single meal in the weekly plan.
 * Used by the controller to return structured data to the client.
 */
public class MealPlanDTO {
    
    @JsonProperty("day")
    private int day;

    @JsonProperty("mealType")
    private String mealType;

    @JsonProperty("recipeLabel")
    private String recipeLabel;

    @JsonProperty("recipeUrl")
    private String recipeUrl;

    @JsonProperty("recipeImage")
    private String recipeImage;

    // Default constructor required by some frameworks (like Jackson)
    public MealPlanDTO() {
    }

    /**
     * Parameterized constructor used by EdamamService to construct the meal plan.
     */
    public MealPlanDTO(int day, String mealType, String recipeLabel, String recipeUrl, String recipeImage) {
        this.day = day;
        this.mealType = mealType;
        this.recipeLabel = recipeLabel;
        this.recipeUrl = recipeUrl;
        this.recipeImage = recipeImage;
    }

    // --- Getters and Setters (omitted for brevity, but they should be present in a complete class) ---
    public int getDay() { return day; }
    public void setDay(int day) { this.day = day; }
    public String getMealType() { return mealType; }
    public void setMealType(String mealType) { this.mealType = mealType; }
    public String getRecipeLabel() { return recipeLabel; }
    public void setRecipeLabel(String recipeLabel) { this.recipeLabel = recipeLabel; }
    public String getRecipeUrl() { return recipeUrl; }
    public void setRecipeUrl(String recipeUrl) { this.recipeUrl = recipeUrl; }
    public String getRecipeImage() { return recipeImage; }
    public void setRecipeImage(String recipeImage) { this.recipeImage = recipeImage; }
}