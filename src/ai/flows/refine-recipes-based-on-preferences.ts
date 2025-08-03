'use server';

/**
 * @fileOverview Refines recipe suggestions based on user dietary preferences.
 *
 * - refineRecipesBasedOnPreferences - A function that refines recipe suggestions.
 * - RefineRecipesBasedOnPreferencesInput - The input type for the refineRecipesBasedOnPreferences function.
 * - RefineRecipesBasedOnPreferencesOutput - The return type for the refineRecipesBasedOnPreferences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineRecipesBasedOnPreferencesInputSchema = z.object({
  recipes: z.array(z.string()).describe('An array of recipe suggestions.'),
  dietaryPreferences: z.string().describe('The dietary preferences of the user (e.g., vegetarian, gluten-free).'),
});
export type RefineRecipesBasedOnPreferencesInput = z.infer<typeof RefineRecipesBasedOnPreferencesInputSchema>;

const RefineRecipesBasedOnPreferencesOutputSchema = z.array(z.string()).describe('An array of refined recipe suggestions based on dietary preferences.');
export type RefineRecipesBasedOnPreferencesOutput = z.infer<typeof RefineRecipesBasedOnPreferencesOutputSchema>;

export async function refineRecipesBasedOnPreferences(input: RefineRecipesBasedOnPreferencesInput): Promise<RefineRecipesBasedOnPreferencesOutput> {
  return refineRecipesBasedOnPreferencesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineRecipesBasedOnPreferencesPrompt',
  input: {schema: RefineRecipesBasedOnPreferencesInputSchema},
  output: {schema: RefineRecipesBasedOnPreferencesOutputSchema},
  prompt: `You are a recipe refinement expert. Given a list of recipes and dietary preferences, you will filter the recipes to only include those that match the dietary preferences.

Recipes: {{{recipes}}}
Dietary Preferences: {{{dietaryPreferences}}}

Return the refined list of recipes.`,
});

const refineRecipesBasedOnPreferencesFlow = ai.defineFlow(
  {
    name: 'refineRecipesBasedOnPreferencesFlow',
    inputSchema: RefineRecipesBasedOnPreferencesInputSchema,
    outputSchema: RefineRecipesBasedOnPreferencesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
