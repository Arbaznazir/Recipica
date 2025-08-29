"use client";

import React, { createContext, useState, useEffect } from 'react';
import type { Recipe } from '@/lib/types';
import { initialRecipes } from '@/lib/data';

interface RecipeContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  updateRecipe: (recipe: Recipe) => void;
  deleteRecipe: (id: string) => void;
  getRecipeById: (id: string) => Recipe | undefined;
}

export const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export const RecipeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    if (typeof window === 'undefined') {
      return initialRecipes;
    }
    try {
      const storedRecipes = localStorage.getItem('recipes');
      return storedRecipes ? JSON.parse(storedRecipes) : initialRecipes;
    } catch (error) {
      console.error("Failed to parse recipes from localStorage", error);
      return initialRecipes;
    }
  });
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
       try {
        localStorage.setItem('recipes', JSON.stringify(recipes));
      } catch (error) {
        console.error("Failed to save recipes to localStorage", error);
      }
    }
  }, [recipes, isClient]);

  const addRecipe = (recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipeData,
      id: new Date().toISOString(),
    };
    setRecipes(prevRecipes => [...prevRecipes, newRecipe]);
  };

  const updateRecipe = (updatedRecipe: Recipe) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe => (recipe.id === updatedRecipe.id ? updatedRecipe : recipe))
    );
  };

  const deleteRecipe = (id: string) => {
    setRecipes(prevRecipes => prevRecipes.filter(recipe => recipe.id !== id));
  };

  const getRecipeById = (id: string) => {
    return recipes.find(recipe => recipe.id === id);
  };

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, deleteRecipe, getRecipeById }}>
      {children}
    </RecipeContext.Provider>
  );
};
