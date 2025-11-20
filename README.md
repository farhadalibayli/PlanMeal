# Plan Meal - AI-Powered Meal Planning Application

> A full-stack application that generates personalized weekly meal plans using React frontend and Java Spring Boot backend integrated with the Edamam Recipe Search API.

## 🏗️ Architecture

**Hexagonal (Ports & Adapters) Pattern**

```
┌─────────────────────────────────────────────┐
│           React Frontend                    │
│        (TypeScript + Vite)                  │
└────────────────────┬────────────────────────┘
                     │ HTTP
                     ↓
┌─────────────────────────────────────────────┐
│       Spring Boot Backend (Hexagonal)       │
│  ┌────────────────────────────────────────┐ │
│  │  REST Controller (Input Adapter)       │ │
│  └────────────┬─────────────────────────┘ │
│               │                            │
│  ┌────────────▼─────────────────────────┐ │
│  │  MealPlanService (Use Case)          │ │
│  └────────────┬─────────────────────────┘ │
│               │                            │
│  ┌────────────▼─────────────────────────┐ │
│  │  RecipeApiClient Port                │ │
│  │  ↓ EdamamRecipeClient (Adapter)      │ │
│  └────────────┬─────────────────────────┘ │
└────────────────┼──────────────────────────┘
                 │ HTTP
                 ↓
         Edamam Recipe Search API
```

## 📂 Project Structure

```
backend/
├── pom.xml
├── src/main/java/com/mealplanner/
│   ├── MealplannerBackendApplication.java
│   ├── domain/
│   │   ├── Recipe.java
│   │   └── MealPlan.java
│   ├── application/
│   │   ├── MealPlanService.java (port)
│   │   └── impl/MealPlanServiceImpl.java
│   ├── adapter/
│   │   ├── in/MealPlanController.java
│   │   └── out/
│   │       ├── RecipeApiClient.java (port)
│   │       ├── MockRecipeApiClient.java
│   │       └── edamam/ (Primary adapter)
│   │           ├── EdamamRecipeClient.java
│   │           └── dto/ (Edamam DTOs)
│   └── config/
│       ├── EdamamApiProperties.java
│       ├── ApiClientProperties.java
│       ├── WebClientConfig.java
│       └── CorsConfig.java
└── src/main/resources/
    └── application.properties

frontend/
├── src/
│   ├── App.tsx (React Router setup)
│   ├── screens/
│   │   ├── PreferencesScreen.tsx
│   │   └── PlanScreen.tsx
│   ├── components/
│   │   ├── Preferences.tsx (multi-select tags)
│   │   ├── WeeklyPlan.tsx
│   │   └── ShoppingList.tsx
│   ├── services/
│   │   └── ApiService.ts
│   └── styles.css
└── package.json
```

