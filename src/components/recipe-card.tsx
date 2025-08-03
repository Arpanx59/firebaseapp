import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ChefHat } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecipeCardProps {
  recipe: string;
  isSaved: boolean;
  onSave: (recipe: string) => void;
  onRecipeClick: (recipe: string) => void;
}

export function RecipeCard({ recipe, isSaved, onSave, onRecipeClick }: RecipeCardProps) {
  return (
    <div className="h-full transform transition-all duration-300 hover:scale-105">
      <Card className="flex flex-col justify-between h-full shadow-md hover:shadow-xl cursor-pointer">
        <div onClick={() => onRecipeClick(recipe)} className="flex-grow">
          <CardHeader>
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1 rounded-full p-2 bg-primary/10">
                  <ChefHat className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold font-headline">{recipe}</CardTitle>
            </div>
          </CardHeader>
        </div>
        <CardFooter className="bg-muted/50">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-muted-foreground"
            onClick={(e) => {
                e.stopPropagation();
                onSave(recipe);
            }}
            aria-label={isSaved ? 'Unsave recipe' : 'Save recipe'}
          >
            <Heart className={cn('mr-2 h-4 w-4', isSaved ? 'text-destructive fill-current' : '')} />
            {isSaved ? 'Saved' : 'Save Recipe'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
