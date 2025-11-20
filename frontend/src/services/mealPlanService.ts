// src/services/mealPlanService.ts

import * as T from '../types/Recipe';

const API_BASE_URL = 'http://localhost:8080/api';

export interface RecipeDTO {
  uri: string;
  label: string;
  image: string;
  source: string;
  url: string;
  ingredientLines: string[];
  calories: number;
  totalTime: number;
  dietLabels?: string[];
  healthLabels?: string[];
  cuisineType?: string[];
  mealType?: string[];
  dishType?: string[];
}

export interface MealPlanDTO {
  day: number;
  mealType: string;
  label: string;
  url: string;
  image: string;
  totalTime: number;
}

export const getRecipes = async (query: string = 'healthy'): Promise<RecipeDTO[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/recipes?query=${encodeURIComponent(query)}`);

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, body: ${errorData.substring(0, 100)}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching recipes:", error);
    throw error;
  }
};

export const generateWeeklyPlan = async (query: string = 'healthy'): Promise<MealPlanDTO[]> => {
  try {
    const recipes = await getRecipes(query);
    
    // Create a 7-day meal plan with 3 meals per day
    const weeklyPlan: MealPlanDTO[] = [];
    const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];
    
    for (let day = 1; day <= 7; day++) {
      for (const mealType of mealTypes) {
        const recipeIndex = ((day - 1) * 3 + mealTypes.indexOf(mealType)) % recipes.length;
        const recipe = recipes[recipeIndex];
        
        weeklyPlan.push({
          day,
          mealType,
          label: recipe.label,
          url: recipe.url,
          image: recipe.image,
          totalTime: recipe.totalTime
        });
      }
    }
    
    return weeklyPlan;
  } catch (error) {
    console.error("Error generating meal plan:", error);
    throw error;
  }
};