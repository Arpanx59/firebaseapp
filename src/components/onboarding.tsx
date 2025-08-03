'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Camera, Heart, UtensilsCrossed, Sparkles } from 'lucide-react';

interface OnboardingProps {
    onComplete: () => void;
}

const onboardingSteps = [
    {
        icon: <Camera className="h-16 w-16 text-primary" />,
        title: 'Welcome to IngrediSnap!',
        description: 'Snap a photo of your ingredients, and let us whip up recipe magic for you.',
        image: 'https://i.ibb.co/6bs551M/tomasz-bazylinski-n2-MoS-V-0-Gk-unsplash.jpg',
        imageHint: 'kitchen ingredients',
    },
    {
        icon: <UtensilsCrossed className="h-16 w-16 text-primary" />,
        title: 'Discover Delicious Recipes',
        description: 'Get instant recipe suggestions based on what you have on hand. No more dinner dilemmas!',
        image: 'https://i.ibb.co/6bs551M/tomasz-bazylinski-n2-Mo-S-V-0-Gk-unsplash.jpg',
        imageHint: 'delicious food',
    },
    {
        icon: <Heart className="h-16 w-16 text-primary" />,
        title: 'Save Your Favorites',
        description: 'Fell in love with a recipe? Save it for later and build your personal cookbook.',
        image: 'https://i.ibb.co/6bs551M/tomasz-bazylinski-n2-Mo-S-V-0-Gk-unsplash.jpg',
        imageHint: 'cookbook recipe',
    }
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const currentStep = onboardingSteps[step];

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col justify-between items-center p-8 transition-opacity duration-500 fade-in-up">
      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-sm mx-auto">
        <div className="mb-8 scale-in" style={{ animationDelay: '100ms' }}>
            {currentStep.icon}
        </div>
        
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 mb-8 scale-in" style={{ animationDelay: '200ms' }}>
            <Image 
              src={currentStep.image} 
              alt={currentStep.title} 
              width={400}
              height={400}
              className="object-cover rounded-full shadow-2xl"
              data-ai-hint={currentStep.imageHint} 
            />
        </div>

        <h2 className="text-3xl font-bold font-headline mb-4 fade-in-up" style={{ animationDelay: '300ms' }}>
            {currentStep.title}
        </h2>
        <p className="text-lg text-muted-foreground fade-in-up" style={{ animationDelay: '400ms' }}>
            {currentStep.description}
        </p>
      </div>

      <div className="w-full max-w-sm mx-auto flex flex-col items-center">
         <div className="flex justify-center space-x-2 mb-8">
            {onboardingSteps.map((_, index) => (
                <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === step ? 'w-6 bg-primary' : 'bg-muted'
                }`}
                />
            ))}
        </div>
        <Button onClick={handleNext} size="lg" className="w-full transform transition-transform duration-200 active:scale-95">
          {step === onboardingSteps.length - 1 ? (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Get Started
              </>
          ) : 'Next'}
        </Button>
      </div>
    </div>
  );
}
