'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Camera, Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getRecipes } from '@/app/actions';

interface IngredientUploaderProps {
  setRecipes: (recipes: string[]) => void;
  setIsLoading: (isLoading: boolean) => void;
}

export function IngredientUploader({ setRecipes, setIsLoading }: IngredientUploaderProps) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [dietaryPreferences, setDietaryPreferences] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!photo) {
      toast({
        title: 'No photo selected',
        description: 'Please upload a photo of your ingredients.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setIsSubmitting(true);
    setRecipes([]);

    try {
      const result = await getRecipes({ photoDataUri: photo, dietaryPreferences });
      if (result.error) {
        throw new Error(result.error);
      }
      setRecipes(result.recipes || []);
      if(!result.recipes || result.recipes.length === 0) {
        toast({
          title: 'No recipes found',
          description: 'We couldn\'t find any recipes for the ingredients. Try a different photo.',
        });
      }
    } catch (e: any) {
      toast({
        title: 'Error',
        description: e.message || 'Failed to suggest recipes.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-xl bg-card">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 items-center">
          <div
            className="relative aspect-video w-full border-2 border-dashed border-muted-foreground/50 rounded-lg flex items-center justify-center cursor-pointer hover:border-primary transition-all duration-300 bg-background group"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
              capture="environment"
            />
            {photo ? (
              <Image src={photo} alt="Ingredients" fill className="object-cover rounded-md transition-transform duration-300 group-hover:scale-105" data-ai-hint="food ingredients"/>
            ) : (
              <div className="text-center text-muted-foreground p-4 transition-transform duration-300 group-hover:scale-110">
                <Camera className="mx-auto h-12 w-12" />
                <p className="mt-2 font-semibold">Click to upload a photo</p>
                <p className="text-xs">or capture with your camera</p>
              </div>
            )}
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="diet" className="text-lg font-semibold">Dietary Preferences (Optional)</Label>
              <Input
                id="diet"
                value={dietaryPreferences}
                onChange={(e) => setDietaryPreferences(e.target.value)}
                placeholder="e.g., vegetarian, gluten-free"
                className="text-base"
                disabled={isSubmitting}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button type="submit" size="lg" className="w-full transform transition-transform duration-200 active:scale-95" disabled={!photo || isSubmitting}>
                   {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin"/> : <Wand2 className="mr-2 h-5 w-5"/>}
                   {isSubmitting ? 'Thinking...' : 'Find Recipes'}
                </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
