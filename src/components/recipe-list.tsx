'use client';

import { RecipeCard } from './recipe-card';

interface RecipeListProps {
  recipes: string[];
  savedRecipes: string[];
  onSave: (recipe: string) => void;
  onRecipeClick: (recipe: string) => void;
}

export function RecipeList({ recipes, onSave, savedRecipes, onRecipeClick }: RecipeListProps) {
  return (
    <section>
      <h2 className="text-3xl font-bold font-headline mb-6">Recipe Suggestions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe, index) => (
          <RecipeCard
            key={index}
            recipe={recipe}
            onSave={onSave}
            onRecipeClick={onRecipeClick}
            isSaved={savedRecipes.includes(recipe)}
            animationDelay={`${index * 100}ms`}
          />
        ))}
      </div>
    </section>
  );
}
