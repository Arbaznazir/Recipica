'use server';
/**
 * @fileOverview Provides emoji suggestions for recipe names and ingredients.
 *
 * - suggestEmojis - A function that suggests emojis for a given recipe name and ingredients.
 * - EmojiSuggestionInput - The input type for the suggestEmojis function.
 * - EmojiSuggestionOutput - The return type for the suggestEmojis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmojiSuggestionInputSchema = z.object({
  recipeName: z.string().describe('The name of the recipe.'),
  ingredients: z.array(z.string()).describe('A list of ingredients in the recipe.'),
});
export type EmojiSuggestionInput = z.infer<typeof EmojiSuggestionInputSchema>;

const EmojiSuggestionOutputSchema = z.object({
  recipeEmoji: z.string().describe('Suggested emoji for the recipe name.'),
  ingredientEmojis: z.record(z.string(), z.string()).describe('Suggested emojis for each ingredient.'),
});
export type EmojiSuggestionOutput = z.infer<typeof EmojiSuggestionOutputSchema>;

export async function suggestEmojis(input: EmojiSuggestionInput): Promise<EmojiSuggestionOutput> {
  return emojiSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emojiSuggestionPrompt',
  input: {schema: EmojiSuggestionInputSchema},
  output: {schema: EmojiSuggestionOutputSchema},
  prompt: `You are a helpful assistant that suggests emojis for recipes and their ingredients.

  Suggest one emoji for the recipe name that best represents the recipe.
  Suggest one emoji for each ingredient that best represents the ingredient.

  Recipe Name: {{{recipeName}}}
  Ingredients: {{#each ingredients}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Return the emojis in the following JSON format:
  { 
    "recipeEmoji": "emoji",
    "ingredientEmojis": {
      "ingredient1": "emoji",
      "ingredient2": "emoji",
      ...
    }
  }
  `,
});

const emojiSuggestionFlow = ai.defineFlow(
  {
    name: 'emojiSuggestionFlow',
    inputSchema: EmojiSuggestionInputSchema,
    outputSchema: EmojiSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
