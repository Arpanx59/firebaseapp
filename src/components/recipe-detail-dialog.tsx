'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { GetRecipeDetailsOutput } from '@/ai/flows/get-recipe-details';

interface RecipeDetailDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    recipe: GetRecipeDetailsOutput | null;
    isLoading: boolean;
}

export function RecipeDetailDialog({ open, onOpenChange, recipe, isLoading }: RecipeDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] h-[80vh]">
        <ScrollArea className="h-full pr-6">
            {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                    <div className="space-y-2">
                        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
                    </div>
                     <Skeleton className="h-6 w-1/2" />
                    <div className="space-y-2">
                        {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
                    </div>
                </div>
            ) : recipe ? (
                <>
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-headline">{recipe.name}</DialogTitle>
                    </DialogHeader>
                    <div className="mt-4 space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold font-headline mb-2">Ingredients</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index}>{ingredient}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold font-headline mb-2">Instructions</h3>
                            <ol className="list-decimal list-inside space-y-2">
                                {recipe.instructions.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </>
            ) : (
                <DialogHeader>
                    <DialogTitle>Recipe not found</DialogTitle>
                    <DialogDescription>
                        We couldn't retrieve the details for this recipe.
                    </DialogDescription>
                </DialogHeader>
            )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
