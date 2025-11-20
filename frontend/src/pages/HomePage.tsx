// src/pages/HomePage.tsx
import React, { useState, useCallback } from 'react';
import { Loader2, Zap, Utensils, XCircle, Calendar } from 'lucide-react';
import { generateWeeklyPlan } from '../services/mealPlanService';
import type { MealPlan } from '../types/Recipe';

const DEFAULT_QUERY = 'healthy';

const RecipeCard: React.FC<{ recipe: MealPlan | null; mealType: string }> = ({ recipe, mealType }) => {
    if (!recipe) {
        return (
            <div className="p-4 bg-gray-50 text-gray-400 rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center h-full min-h-[100px]">
                <Utensils className="w-6 h-6 mb-1" />
                <p className="text-sm font-medium">No {mealType} planned</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 p-4">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{recipe.label}</h3>
                </div>
                {recipe.url && (
                    <a 
                        href={recipe.url} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 px-3 py-1.5 text-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md transition-colors"
                        title="View Recipe"
                    >
                        View
                    </a>
                )}
            </div>
        </div>
    );
};

const HomePage: React.FC = () => {
    const [weeklyPlan, setWeeklyPlan] = useState<MealPlan[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generatePlan = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setWeeklyPlan([]);

        try {
            const plan = await generateWeeklyPlan(DEFAULT_QUERY);
            if (plan.length === 0) {
                setError('No recipes found. Try a different search term.');
            } else {
                setWeeklyPlan(plan);
            }
        } catch (err) {
            console.error('Error generating meal plan:', err);
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to generate meal plan: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Group meals by day
    const mealsByDay = weeklyPlan.reduce((acc, meal) => {
        if (!acc[meal.day]) {
            acc[meal.day] = [];
        }
        acc[meal.day].push(meal);
        return acc;
    }, {} as Record<number, MealPlan[]>);

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Zap className="w-6 h-6 text-indigo-600" />
                        <h1 className="text-xl font-bold text-gray-900">MealPlan</h1>
                    </div>
                    <button
                        onClick={generatePlan}
                        disabled={isLoading}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                                Generating...
                            </>
                        ) : (
                            'Generate Plan'
                        )}
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-8">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <XCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {Object.keys(mealsByDay).length > 0 ? (
                    <div className="space-y-8">
                        {Object.entries(mealsByDay).map(([day, meals]) => (
                            <div key={day} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                        <Calendar className="w-5 h-5 text-indigo-500" />
                                        {dayNames[parseInt(day) % 7]} (Day {day})
                                    </h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                                    {meals.map((meal, index) => (
                                        <RecipeCard 
                                            key={`${day}-${meal.mealType}-${index}`} 
                                            recipe={meal} 
                                            mealType={meal.mealType} 
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-4xl w-full">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-indigo-100 mb-6">
                                    <Zap className="h-10 w-10 text-indigo-600" />
                                </div>
                                <h2 className="text-4xl font-bold text-indigo-900 mb-2">Weekly Meal Plans</h2>
                                <p className="text-lg text-indigo-700 mb-12">Fresh recipes, one click away</p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                    <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-2xl shadow-sm border border-pink-100 transform transition-all hover:scale-105">
                                        <div className="h-12 w-12 rounded-xl bg-pink-100 flex items-center justify-center mb-4 mx-auto">
                                            <Utensils className="h-6 w-6 text-pink-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-pink-800">Tasty</h3>
                                    </div>
                                    
                                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl shadow-sm border border-amber-100 transform transition-all hover:scale-105">
                                        <div className="h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4 mx-auto">
                                            <Calendar className="h-6 w-6 text-amber-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-amber-800">Planned</h3>
                                    </div>
                                    
                                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl shadow-sm border border-emerald-100 transform transition-all hover:scale-105">
                                        <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4 mx-auto">
                                            <Zap className="h-6 w-6 text-emerald-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-emerald-800">Quick</h3>
                                    </div>
                                </div>
                                
                                <button
                                    onClick={generatePlan}
                                    disabled={isLoading}
                                    className="relative overflow-hidden group inline-flex items-center px-8 py-4 text-lg font-semibold rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                                >
                                    <span className="relative z-10 flex items-center">
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                                                Creating...
                                            </>
                                        ) : (
                                            <>
                                                <Zap className="-ml-1 mr-3 h-5 w-5" />
                                                Generate My Plan
                                            </>
                                        )}
                                    </span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default HomePage;