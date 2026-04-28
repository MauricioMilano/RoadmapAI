import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Flashcard } from '@/components/flashcards/Flashcard';
import { useAI } from '@/hooks/useAI';
import { generateFlashcardsPrompt } from '@/lib/prompts';
import { Loader2, Sparkles, RotateCcw, Maximize2 } from 'lucide-react';
import type { Flashcard as FlashcardType } from '@/types';

interface FlashcardsTabProps {
  topicId: string;
  topicTitle: string;
  topicContent?: string;
  onExpand?: () => void;
}

export function FlashcardsTab({
  topicId,
  topicTitle,
  topicContent,
  onExpand,
}: FlashcardsTabProps) {
  const { sendMessage } = useAI();
  const [customPrompt, setCustomPrompt] = useState('');
  const [flashcards, setFlashcards] = useState<FlashcardType[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const basePrompt = generateFlashcardsPrompt(topicTitle, topicContent);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    const content = await sendMessage([{ role: 'user', content: finalPrompt }]);

    if (content) {
      try {
        const cards = JSON.parse(content);
        const mapped: FlashcardType[] = cards.map((c: any, i: number) => ({
          id: `${topicId}-fc-${i}`,
          front: c.front,
          back: c.back,
          topicId,
          reviewed: false,
          confidence: 3 as 1 | 2 | 3 | 4 | 5,
        }));
        setFlashcards(mapped);
        setCurrentIndex(0);
        setCompleted([]);
      } catch {
        const match = content.match(/\[[\s\S]*\]/);
        if (match) {
          try {
            const cards = JSON.parse(match[0]);
            const mapped: FlashcardType[] = cards.map((c: any, i: number) => ({
              id: `${topicId}-fc-${i}`,
              front: c.front,
              back: c.back,
              topicId,
              reviewed: false,
              confidence: 3 as 1 | 2 | 3 | 4 | 5,
            }));
            setFlashcards(mapped);
            setCurrentIndex(0);
            setCompleted([]);
          } catch {}
        }
      }
    }
    setIsGenerating(false);
  };

  const handleRate = useCallback(
    (confidence: 1 | 2 | 3 | 4 | 5) => {
      if (!flashcards) return;
      const currentCard = flashcards[currentIndex];
      setCompleted(prev => [...prev, currentCard.id]);

      if (currentIndex < flashcards.length - 1) {
        setTimeout(() => setCurrentIndex(prev => prev + 1), 300);
      }
    },
    [flashcards, currentIndex]
  );

  const handleRestart = () => {
    setCurrentIndex(0);
    setCompleted([]);
  };

  const handleReset = () => {
    setFlashcards(null);
    setCurrentIndex(0);
    setCompleted([]);
  };

  if (flashcards && flashcards.length > 0) {
    const isComplete = completed.length === flashcards.length;

    if (isComplete) {
      return (
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <div className="p-4 rounded-full bg-emerald-50 w-fit mb-4">
            <Sparkles className="w-8 h-8 text-emerald-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">Deck Complete!</h3>
          <p className="text-xs text-slate-500 mb-5">
            You reviewed all {flashcards.length} flashcards
          </p>
          <div className="flex gap-2">
            <Button onClick={handleRestart} variant="outline" size="sm" className="rounded-xl gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              Review Again
            </Button>
            <Button onClick={handleReset} variant="outline" size="sm" className="rounded-xl">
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
          <span className="text-xs font-medium text-slate-500">
            {currentIndex + 1} of {flashcards.length}
          </span>
          {onExpand && (
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={onExpand}>
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
            </Button>
          )}
        </div>
        <Progress value={progress} className="h-1" />

        <Flashcard flashcard={currentCard} onRate={handleRate} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Prompt personalizado para os flashcards (opcional)"
        value={customPrompt}
        onChange={(e) => setCustomPrompt(e.target.value)}
        className="min-h-[52px] text-xs resize-none rounded-xl border-slate-200 focus:border-emerald-300"
      />

      <Button
        variant="outline"
        className="w-full justify-start gap-2.5 h-11 rounded-xl border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 text-slate-700"
        onClick={handleGenerate}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
        ) : (
          <Sparkles className="w-4 h-4 text-emerald-500" />
        )}
        <span className="text-sm">
          {isGenerating ? 'Gerando flashcards...' : 'Gerar Flashcards'}
        </span>
      </Button>
    </div>
  );
}