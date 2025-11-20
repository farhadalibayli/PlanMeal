// In c:\Users\ASUS\Desktop\Plan-meal\backend\src\main\java\com\mealplanner\dto\RecipeDTO.java
package com.mealplanner.dto;

import java.util.List;

public class RecipeDTO {
    private String uri;
    private String label;
    private String image;
    private String source;
    private String url;
    private List<String> dietLabels;
    private List<String> healthLabels;
    private List<String> ingredientLines;
    private double calories;
    private double totalTime;
    private List<String> cuisineType;
    private List<String> mealType;
    private List<String> dishType;

    // Getters and Setters
    public String getUri() { return uri; }
    public void setUri(String uri) { this.uri = uri; }
    
    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }
    
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    
    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }
    
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    
    public List<String> getDietLabels() { return dietLabels; }
    public void setDietLabels(List<String> dietLabels) { this.dietLabels = dietLabels; }
    
    public List<String> getHealthLabels() { return healthLabels; }
    public void setHealthLabels(List<String> healthLabels) { this.healthLabels = healthLabels; }
    
    public List<String> getIngredientLines() { return ingredientLines; }
    public void setIngredientLines(List<String> ingredientLines) { this.ingredientLines = ingredientLines; }
    
    public double getCalories() { return calories; }
    public void setCalories(double calories) { this.calories = calories; }
    
    public double getTotalTime() { return totalTime; }
    public void setTotalTime(double totalTime) { this.totalTime = totalTime; }
    
    public List<String> getCuisineType() { return cuisineType; }
    public void setCuisineType(List<String> cuisineType) { this.cuisineType = cuisineType; }
    
    public List<String> getMealType() { return mealType; }
    public void setMealType(List<String> mealType) { this.mealType = mealType; }
    
    public List<String> getDishType() { return dishType; }
    public void setDishType(List<String> dishType) { this.dishType = dishType; }
}