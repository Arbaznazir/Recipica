import type { Recipe } from './types';

export const initialRecipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Tomato Pasta',
    emoji: '🍝',
    ingredients: [
      { id: 'i1-1', name: 'Spaghetti', emoji: '🍝' },
      { id: 'i1-2', name: 'Tomato Sauce', emoji: '🍅' },
      { id: 'i1-3', name: 'Garlic', emoji: '🧄' },
      { id: 'i1-4', name: 'Olive Oil', emoji: '🫒' },
      { id: 'i1-5', name: 'Basil', emoji: '🌿' },
    ],
    steps: [
      { id: 's1-1', description: 'Boil water and cook spaghetti according to package instructions.' },
      { id: 's1-2', description: 'In a separate pan, heat olive oil and sauté minced garlic until fragrant.' },
      { id: 's1-3', description: 'Pour in the tomato sauce, bring to a simmer, and season with salt and pepper.' },
      { id: 's1-4', description: 'Drain the pasta and add it to the sauce. Toss to combine.' },
      { id: 's1-5', description: 'Garnish with fresh basil leaves before serving.' },
    ],
  },
  {
    id: '2',
    title: 'Avocado Toast',
    emoji: '🥑',
    ingredients: [
      { id: 'i2-1', name: 'Bread slices', emoji: '🍞' },
      { id: 'i2-2', name: 'Avocado', emoji: '🥑' },
      { id: 'i2-3', name: 'Red pepper flakes', emoji: '🌶️' },
      { id: 'i2-4', name: 'Salt', emoji: '🧂' },
      { id: 'i2-5', name: 'Lemon juice', emoji: '🍋' },
    ],
    steps: [
      { id: 's2-1', description: 'Toast the bread slices to your desired crispness.' },
      { id: 's2-2', description: 'Mash the avocado in a bowl and mix with a squeeze of lemon juice and a pinch of salt.' },
      { id: 's2-3', description: 'Spread the mashed avocado evenly on the toast.' },
      { id: 's2-4', description: 'Sprinkle with red pepper flakes for a little heat.' },
    ],
  },
];
