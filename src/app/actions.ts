'use server';

import {
  suggestRecipesFromIngredients,
  type SuggestRecipesFromIngredientsInput,
  type SuggestRecipesFromIngredientsOutput,
} from '@/ai/flows/suggest-recipes-from-ingredients';

interface ActionResult {
    recipes?: string[];
    error?: string;
}

export async function getRecipes(input: SuggestRecipesFromIngredientsInput): Promise<ActionResult> {
  try {
    if (!input.photoDataUri) {
        return { error: 'No photo provided.' };
    }
    const result: SuggestRecipesFromIngredientsOutput = await suggestRecipesFromIngredients(input);
    return { recipes: result.recipes };
  } catch (e: any) {
    console.error('AI flow failed:', e);
    return { error: e.message || 'An unexpected error occurred while generating recipes.' };
  }
}
