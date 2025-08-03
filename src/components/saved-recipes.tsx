'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Bookmark } from 'lucide-react';

interface SavedRecipesProps {
  recipes: string[];
  onRemove: (recipe: string) => void;
}

export function SavedRecipes({ recipes, onRemove }: SavedRecipesProps) {
  if (recipes.length === 0) {
    return null;
  }
  
  return (
    <section>
      <h2 className="text-3xl font-bold font-headline mb-6 flex items-center gap-3">
        <Bookmark className="h-8 w-8 text-accent"/>
        Saved Recipes
      </h2>
      <Card className="shadow-md scale-in" style={{ animationDelay: '100ms' }}>
          <CardContent className="p-4">
              <ul className="space-y-2">
              {recipes.map((recipe) => (
                  <li key={recipe} className="flex items-center justify-between p-2 rounded-md hover:bg-accent/10 transition-colors duration-200">
                  <span className="font-medium">{recipe}</span>
                  <Button variant="ghost" size="icon" onClick={() => onRemove(recipe)} className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-full transform transition-transform active:scale-90">
                      <X className="h-4 w-4" />
                      <span className="sr-only">Remove {recipe}</span>
                  </Button>
                  </li>
              ))}
              </ul>
          </CardContent>
      </Card>
    </section>
  );
}
