'use server';

/**
 * @fileOverview Retrieves detailed information for a specific recipe.
 *
 * - getRecipeDetails - A function that gets the details for a recipe.
 * - GetRecipeDetailsInput - The input type for the getRecipeDetails function.
 * - GetRecipeDetailsOutput - The return type for the getRecipeDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetRecipeDetailsInputSchema = z.object({
  recipeName: z.string().describe('The name of the recipe to get details for.'),
});
export type GetRecipeDetailsInput = z.infer<typeof GetRecipeDetailsInputSchema>;

const GetRecipeDetailsOutputSchema = z.object({
    name: z.string().describe('The name of the recipe.'),
    ingredients: z.array(z.string()).describe('A list of ingredients for the recipe.'),
    instructions: z.array(z.string()).describe('The preparation instructions for the recipe.'),
});
export type GetRecipeDetailsOutput = z.infer<typeof GetRecipeDetailsOutputSchema>;

export async function getRecipeDetails(input: GetRecipeDetailsInput): Promise<GetRecipeDetailsOutput> {
  return getRecipeDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getRecipeDetailsPrompt',
  input: {schema: GetRecipeDetailsInputSchema},
  output: {schema: GetRecipeDetailsOutputSchema},
  prompt: `You are a recipe expert. Provide the detailed recipe for the following dish.

Recipe Name: {{{recipeName}}}

Provide the ingredients and instructions for this recipe.`,
});

const getRecipeDetailsFlow = ai.defineFlow(
  {
    name: 'getRecipeDetailsFlow',
    inputSchema: GetRecipeDetailsInputSchema,
    outputSchema: GetRecipeDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
