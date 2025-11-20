// src/types/Recipe.ts
export interface Recipe {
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

export interface MealPlan {
    day: number;
    mealType: string;
    label: string;
    url: string;
    image: string;
    totalTime: number;
}

export type WeeklyMealPlan = MealPlan[];