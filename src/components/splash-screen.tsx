'use client';
import { ChefHat } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground animate-pulse">
      <div className="flex items-center gap-4">
        <ChefHat className="h-16 w-16 text-primary" />
        <h1 className="text-5xl font-bold font-headline tracking-tighter">IngrediSnap</h1>
      </div>
    </div>
  );
}
