import { useState, useCallback } from 'react';
import { Flashcard } from './Flashcard';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { X, RotateCcw, Sparkles } from 'lucide-react';
import type { Flashcard as FlashcardType } from '@/types';

interface FlashcardDeckProps {
  flashcards: FlashcardType[];
  onClose: () => void;
  onUpdateFlashcard: (flashcardId: string, confidence: 1 | 2 | 3 | 4 | 5) => void;
}

export function FlashcardDeck({ flashcards, onClose, onUpdateFlashcard }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [isFlippingBack, setIsFlippingBack] = useState(false);

  const currentCard = flashcards[currentIndex];
  const progress = ((currentIndex + 1) / flashcards.length) * 100;

  const handleNext = useCallback(() => {
    if (!currentCard) return;
    setIsFlippingBack(true);

    // Wait for flip-back animation (500ms) to finish before advancing
    setTimeout(() => {
      setCompleted(prev => [...prev, currentCard.id]);
      onUpdateFlashcard(currentCard.id, 3); // default confidence

      if (currentIndex < flashcards.length - 1) {
        setCurrentIndex(prev => prev + 1);
      }
      setIsFlippingBack(false);
    }, 500);
  }, [currentCard, currentIndex, flashcards.length, onUpdateFlashcard]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setCompleted([]);
  };

  const isComplete = completed.length === flashcards.length;

  if (flashcards.length === 0) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
              <div className="flex items-center justify-center flex-1 px-6">
                <div className="text-center">
                  <Sparkles className="w-8 h-8 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No flashcards yet</p>
            <Button onClick={onClose} variant="outline" className="mt-4 rounded-xl">
              Close
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
              <div className="flex items-center justify-center flex-1 px-6">
                <div className="text-center max-w-sm">
                  <div className="p-4 rounded-full bg-status-success w-fit mx-auto mb-4">
                                      <Sparkles className="w-8 h-8 text-status-success" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground mb-2">Deck Complete!</h2>
                  <p className="text-sm text-muted-foreground mb-6">
              You reviewed all {flashcards.length} flashcards
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={handleRestart} variant="outline" className="rounded-xl">
                <RotateCcw className="w-4 h-4 mr-2" />
                Review Again
              </Button>
              <Button onClick={onClose} className="rounded-xl">
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-accent">
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
            <span className="text-sm font-medium text-muted-foreground">
              {currentIndex + 1} of {flashcards.length}
            </span>
            <div className="w-7" />
          </div>

      <div className="px-4 pt-2">
        <Progress value={progress} className="h-1" />
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <Flashcard
          key={currentIndex}
          flashcard={currentCard}
          onNext={handleNext}
          isFlippingBack={isFlippingBack}
        />
      </div>
    </div>
  );
}