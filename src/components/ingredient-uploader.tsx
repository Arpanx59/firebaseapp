'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Camera, Mic, Loader2, Wand2 } from 'lucide-react';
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
  const [isListening, setIsListening] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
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

  const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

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
  
  useEffect(() => {
    if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      if (command.includes('find recipe') || command.includes('find recipes')) {
        toast({ title: 'Voice command received!', description: 'Finding recipes for you...' });
        formRef.current?.requestSubmit();
      } else {
        toast({ title: 'Command not recognized', description: `We heard "${command}", try saying "Find recipes".`, variant: 'destructive' });
      }
    };

    recognition.onerror = (event) => {
        if(event.error !== 'no-speech') {
            toast({ title: 'Voice Recognition Error', description: event.error, variant: 'destructive' });
        }
    };
    
    recognition.onend = () => {
        setIsListening(false);
    }

    if (isListening) {
      recognition.start();
    }
    
    return () => {
      recognition.abort();
    }
  }, [isListening, toast]);


  const handleMicClick = () => {
    if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
        toast({ title: 'Unsupported Browser', description: 'Voice recognition is not supported by your browser.', variant: 'destructive' });
        return;
    }
    setIsListening(prevState => !prevState);
  }

  return (
    <Card className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl bg-card">
      <CardContent className="p-6">
        <form ref={formRef} onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 items-center">
          <div
            className="relative aspect-video w-full border-2 border-dashed border-muted-foreground/50 rounded-lg flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-background"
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
              <Image src={photo} alt="Ingredients" fill className="object-cover rounded-md" data-ai-hint="food ingredients"/>
            ) : (
              <div className="text-center text-muted-foreground p-4">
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
                <Button type="submit" size="lg" className="w-full sm:w-auto flex-grow" disabled={!photo || isSubmitting}>
                   {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin"/> : <Wand2 className="mr-2 h-5 w-5"/>}
                   {isSubmitting ? 'Thinking...' : 'Find Recipes'}
                </Button>
                <Button type="button" size="lg" variant={isListening ? 'destructive' : 'outline'} onClick={handleMicClick} disabled={isSubmitting}>
                    <Mic className={`h-5 w-5 ${isListening ? 'text-destructive animate-pulse' : ''}`} />
                    <span className="sr-only">Use voice command</span>
                </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
