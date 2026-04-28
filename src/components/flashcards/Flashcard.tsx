import { useState } from 'react';
import type { Flashcard as FlashcardType } from '@/types';

interface FlashcardProps {
  flashcard: FlashcardType;
  onRate: (confidence: 1 | 2 | 3 | 4 | 5) => void;
}

export function Flashcard({ flashcard, onRate }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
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
        <div className="absolute inset-0 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center p-6 backface-hidden">
          <p className="text-lg font-medium text-slate-800 text-center leading-relaxed">
            {flashcard.front}
          </p>
          {!isFlipped && (
            <p className="absolute bottom-4 text-xs text-slate-400">Tap to reveal</p>
          )}
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-indigo-50 rounded-2xl border border-indigo-100 shadow-sm flex items-center justify-center p-6 backface-hidden rotate-y-180">
          <p className="text-base text-slate-700 text-center leading-relaxed">
            {flashcard.back}
          </p>
        </div>
      </div>

      {isFlipped && (
        <div className="mt-6">
          <p className="text-xs font-medium text-slate-500 text-center mb-3">
            How well did you know this?
          </p>
          <div className="flex justify-center gap-2">
            {[
              { value: 1 as const, label: 'Not at all', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
              { value: 2 as const, label: 'Hard', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
              { value: 3 as const, label: 'Okay', color: 'bg-amber-100 text-amber-700 hover:bg-amber-200' },
              { value: 4 as const, label: 'Easy', color: 'bg-lime-100 text-lime-700 hover:bg-lime-200' },
              { value: 5 as const, label: 'Perfect', color: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' },
            ].map(btn => (
              <button
                key={btn.value}
                onClick={() => onRate(btn.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${btn.color}`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}