import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-recipes-from-ingredients.ts';
import '@/ai/flows/refine-recipes-based-on-preferences.ts';