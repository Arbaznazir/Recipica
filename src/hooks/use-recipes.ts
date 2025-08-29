"use client";

import { useContext } from 'react';
import { RecipeContext } from '@/context/recipe-context';

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};
