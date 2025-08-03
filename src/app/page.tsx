'use client';

import { useState, useEffect } from 'react';
import { IngredientUploader } from '@/components/ingredient-uploader';
import { RecipeList } from '@/components/recipe-list';
import { SavedRecipes } from '@/components/saved-recipes';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { ChefHat } from 'lucide-react';
import { SplashScreen } from '@/components/splash-screen';
import { RecipeDetailDialog } from '@/components/recipe-detail-dialog';
import { getRecipeDetails } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { GetRecipeDetailsOutput } from '@/ai/flows/get-recipe-details';
import { Onboarding } from '@/components/onboarding';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [suggestedRecipes, setSuggestedRecipes] = useState<string[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null);
  const [recipeDetails, setRecipeDetails] = useState<GetRecipeDetailsOutput | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const { toast } = useToast();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      try {
        const onboardingComplete = localStorage.getItem('onboardingComplete');
        if (!onboardingComplete) {
          setShowOnboarding(true);
        }
      } catch (e) {
        console.error("Failed to check onboarding status from localStorage", e);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      const storedRecipes = localStorage.getItem('savedRecipes');
      if (storedRecipes) {
        setSavedRecipes(JSON.parse(storedRecipes));
      }
    } catch (e) {
      console.error("Failed to load saved recipes from localStorage", e);
    }
  }, []);

  const handleOnboardingComplete = () => {
    try {
      localStorage.setItem('onboardingComplete', 'true');
    } catch (e) {
      console.error("Failed to save onboarding status to localStorage", e);
    }
    setShowOnboarding(false);
  };

  const handleToggleSave = (recipe: string) => {
    let newSavedRecipes;
    if (savedRecipes.includes(recipe)) {
      newSavedRecipes = savedRecipes.filter((r) => r !== recipe);
    } else {
      newSavedRecipes = [...savedRecipes, recipe];
    }
    setSavedRecipes(newSavedRecipes);
    try {
      localStorage.setItem('savedRecipes', JSON.stringify(newSavedRecipes));
    } catch (e) {
      console.error("Failed to save recipes to localStorage", e);
    }
  };

  const handleRemoveSaved = (recipe: string) => {
    const newSavedRecipes = savedRecipes.filter((r) => r !== recipe);
    setSavedRecipes(newSavedRecipes);
     try {
      localStorage.setItem('savedRecipes', JSON.stringify(newSavedRecipes));
    } catch (e) {
      console.error("Failed to save recipes to localStorage", e);
    }
  };
  
  const handleRecipeClick = async (recipeName: string) => {
    setSelectedRecipe(recipeName);
    setIsDetailLoading(true);
    const result = await getRecipeDetails({ recipeName });
    if (result.error) {
        toast({
            title: 'Error getting recipe details',
            description: result.error,
            variant: 'destructive',
        });
    } else {
        setRecipeDetails(result.recipe || null);
    }
    setIsDetailLoading(false);
  };

  if (showSplash) {
    return <SplashScreen />;
  }
  
  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="py-8 px-4 sm:px-6 lg:px-8 fade-in-up">
        <div className="mx-auto max-w-4xl flex items-center gap-4">
          <div className="bg-primary/20 p-2 rounded-full">
            <ChefHat className="h-10 w-10 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
              IngrediSnap
            </h1>
            <p className="mt-1 text-lg text-muted-foreground">
              Snap a photo of your ingredients and get instant recipe ideas.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
          <IngredientUploader
            setRecipes={setSuggestedRecipes}
            setIsLoading={setIsLoading}
          />
        </div>

        {isLoading && (
          <div className="mt-12 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-2xl font-headline font-semibold mb-4">Finding delicious recipes for you...</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3 p-4 border rounded-lg bg-card">
                  <Skeleton className="h-[125px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {!isLoading && suggestedRecipes.length > 0 && (
          <div className="mt-12 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <RecipeList
              recipes={suggestedRecipes}
              onSave={handleToggleSave}
              onRecipeClick={handleRecipeClick}
              savedRecipes={savedRecipes}
            />
          </div>
        )}

        {savedRecipes.length > 0 && (
          <div className="mt-16 fade-in-up" style={{ animationDelay: '0.6s' }}>
             <Separator className="my-8" />
            <SavedRecipes
              recipes={savedRecipes}
              onRemove={handleRemoveSaved}
            />
          </div>
        )}
      </main>
      <RecipeDetailDialog 
        open={!!selectedRecipe}
        onOpenChange={(isOpen) => {
          if(!isOpen) {
            setSelectedRecipe(null);
            setRecipeDetails(null);
          }
        }}
        recipe={recipeDetails}
        isLoading={isDetailLoading}
      />
    </div>
  );
}
