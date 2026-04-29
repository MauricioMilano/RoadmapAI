import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import type { Flashcard as FlashcardType } from '@/types';

interface FlashcardProps {
  flashcard: FlashcardType;
  onNext: () => void;
  isFlippingBack?: boolean;
}

export function Flashcard({ flashcard, onNext, isFlippingBack }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (!isFlipped && !isFlippingBack) {
      setIsFlipped(true);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    // Wait for flip-back animation (500ms) before advancing
    setTimeout(() => {
      onNext();
    }, 500);
  };

  return (
    <div className="perspective-1000 w-full max-w-sm mx-auto">
      <div
        onClick={handleClick}
        className={`relative w-full aspect-[3/2] cursor-pointer transition-transform duration-500 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 bg-card rounded-2xl border shadow-sm flex items-center justify-center p-6 backface-hidden">
                  <p className="text-lg font-medium text-foreground text-center leading-relaxed">
                    {flashcard.front}
                  </p>
                  {!isFlipped && (
                    <p className="absolute bottom-4 text-xs text-muted-foreground">Tap to reveal</p>
                  )}
                </div>
        
                {/* Back */}
                <div className="absolute inset-0 bg-primary/10 rounded-2xl border border-primary/20 shadow-sm flex items-center justify-center p-6 backface-hidden rotate-y-180">
                  <p className="text-base text-foreground/80 text-center leading-relaxed">
            {flashcard.back}
          </p>
        </div>
      </div>

      {isFlipped && (
        <div className="mt-4 flex justify-center">
          <Button
            onClick={handleNext}
            className="rounded-xl px-6"
            disabled={isFlippingBack}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}