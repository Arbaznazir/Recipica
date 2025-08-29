export interface Ingredient {
  id: string;
  name: string;
  emoji: string;
}

export interface RecipeStep {
  id: string;
  description: string;
}

export interface Recipe {
  id: string;
  title: string;
  emoji: string;
  ingredients: Ingredient[];
  steps: RecipeStep[];
}
