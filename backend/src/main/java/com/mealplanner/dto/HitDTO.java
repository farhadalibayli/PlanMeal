package com.mealplanner.dto;

public class HitDTO {
    // The actual Recipe object nested inside the Hit
    private RecipeDTO recipe;

    // Constructors
    public HitDTO() {}

    // Getters and Setters
    public RecipeDTO getRecipe() { return recipe; }
    public void setRecipe(RecipeDTO recipe) { this.recipe = recipe; }
}