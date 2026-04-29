import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Flashcard } from '@/components/flashcards/Flashcard';
import { useGeneration } from '@/contexts/GenerationContext';
import { generateFlashcardsPrompt } from '@/lib/prompts';
import { Loader2, Sparkles, RotateCcw, Maximize2 } from 'lucide-react';
import type { Flashcard as FlashcardType } from '@/types';

interface FlashcardsTabProps {
  topicId: string;
  topicTitle: string;
  topicContent?: string;
  courseDescription?: string;
  onExpand?: () => void;
}

export function FlashcardsTab({
  topicId,
  topicTitle,
  topicContent,
  courseDescription,
  onExpand,
}: FlashcardsTabProps) {
  const { getGeneration, startGeneration } = useGeneration();
  const [customPrompt, setCustomPrompt] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [isFlippingBack, setIsFlippingBack] = useState(false);

  const generation = getGeneration(topicId, 'flashcards');
  const isGenerating = generation?.isLoading ?? false;
  const flashcards = generation?.result as FlashcardType[] | undefined;

  useEffect(() => {
    if (flashcards) {
      setCurrentIndex(0);
      setCompleted([]);
    }
  }, [flashcards]);

  const handleNext = () => {
    if (!flashcards) return;
    const currentCard = flashcards[currentIndex];
    setIsFlippingBack(true);

    setTimeout(() => {
      setCompleted(prev => [...prev, currentCard.id]);
      if (currentIndex < flashcards.length - 1) {
        setCurrentIndex(prev => prev + 1);
      }
      setIsFlippingBack(false);
    }, 500);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setCompleted([]);
  };

  if (flashcards && flashcards.length > 0) {
    const isComplete = completed.length === flashcards.length;

    if (isComplete) {
      return (
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <div className="p-4 rounded-full bg-emerald-950/30 w-fit mb-4">
                      <Sparkles className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">Deck Complete!</h3>
                    <p className="text-xs text-muted-foreground mb-5">
            You reviewed all {flashcards.length} flashcards
          </p>
          <div className="flex gap-2">
            <Button onClick={handleRestart} variant="outline" size="sm" className="rounded-xl gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Review Again
            </Button>
            <Button
              onClick={() => {
                // TODO: clear and regenerate
              }}
              variant="outline"
              size="sm"
              className="rounded-xl"
            >
              New Deck
            </Button>
          </div>
        </div>
      );
    }

    const currentCard = flashcards[currentIndex];
    const progress = ((currentIndex + 1) / flashcards.length) * 100;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            {currentIndex + 1} of {flashcards.length}
          </span>
          {onExpand && (
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={onExpand}>
              <Maximize2 className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>
          )}
        </div>
        <Progress value={progress} className="h-1" />

        <Flashcard
          flashcard={currentCard}
          onNext={handleNext}
          isFlippingBack={isFlippingBack}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Custom prompt for flashcards (optional)"
        value={customPrompt}
        onChange={(e) => setCustomPrompt(e.target.value)}
        className="min-h-[52px] text-xs resize-none rounded-xl border focus:border-emerald-300"
      />

      <Button
        variant="outline"
        className="w-full justify-start gap-2.5 h-11 rounded-xl border hover:border-emerald-300 hover:bg-emerald-950/30 text-foreground/80"
        onClick={async () => {
          const basePrompt = generateFlashcardsPrompt(topicTitle, topicContent, courseDescription);
          const finalPrompt = customPrompt
            ? `${basePrompt}\n\nUser custom instructions: ${customPrompt}`
            : basePrompt;
          await startGeneration(topicId, 'flashcards', finalPrompt);
        }}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
        ) : (
          <Sparkles className="w-4 h-4 text-emerald-500" />
        )}
        <span className="text-sm">
          {isGenerating ? 'Generating flashcards...' : 'Generate Flashcards'}
        </span>
      </Button>
    </div>
  );
}