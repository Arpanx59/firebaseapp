'use server';

/**
 * @fileOverview Recipe suggestion flow based on ingredient photos.
 *
 * - suggestRecipesFromIngredients - A function that suggests recipes based on ingredient photos.
 * - SuggestRecipesFromIngredientsInput - The input type for the suggestRecipesFromIngredients function.
 * - SuggestRecipesFromIngredientsOutput - The return type for the suggestRecipesFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRecipesFromIngredientsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of ingredients, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  dietaryPreferences: z
    .string()
    .optional()
    .describe('The dietary preferences of the user, e.g. vegetarian, vegan, gluten-free.'),
});
export type SuggestRecipesFromIngredientsInput = z.infer<typeof SuggestRecipesFromIngredientsInputSchema>;

const SuggestRecipesFromIngredientsOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of recipe suggestions based on the identified ingredients.'),
});
export type SuggestRecipesFromIngredientsOutput = z.infer<typeof SuggestRecipesFromIngredientsOutputSchema>;

export async function suggestRecipesFromIngredients(input: SuggestRecipesFromIngredientsInput): Promise<SuggestRecipesFromIngredientsOutput> {
  return suggestRecipesFromIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesFromIngredientsPrompt',
  input: {schema: SuggestRecipesFromIngredientsInputSchema},
  output: {schema: SuggestRecipesFromIngredientsOutputSchema},
  prompt: `You are a recipe suggestion bot. A user will upload a picture of ingredients and you will suggest recipes that can be made with those ingredients.

  Consider the user's dietary preferences when suggesting recipes. Here are the user's dietary preferences: {{{dietaryPreferences}}}

  Suggest at least 3 recipes, but no more than 5.

  Ingredients photo: {{media url=photoDataUri}}
  `,
});

const suggestRecipesFromIngredientsFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFromIngredientsFlow',
    inputSchema: SuggestRecipesFromIngredientsInputSchema,
    outputSchema: SuggestRecipesFromIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
