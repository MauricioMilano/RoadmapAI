import { CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '@/types';

interface MultipleChoiceProps {
  question: Question;
  onAnswer: (questionId: string, answer: string) => void;
  showResult?: boolean;
  selectedAnswer?: string;
}

export function MultipleChoice({ question, onAnswer, showResult, selectedAnswer }: MultipleChoiceProps) {
  if (!question.options) return null;

  const getOptionStyle = (option: string) => {
      if (!showResult) {
        return selectedAnswer === option
          ? 'border-quiz-option-selected bg-quiz-option-selected text-primary'
          : 'border hover:border-foreground/30 hover:bg-accent';
      }
  
      if (option === question.correctAnswer) {
        return 'border-quiz-correct bg-quiz-correct/30 text-quiz-correct';
      }
  
      if (selectedAnswer === option && option !== question.correctAnswer) {
        return 'border-quiz-incorrect bg-quiz-incorrect/30 text-quiz-incorrect';
      }
  
      return 'border opacity-60';
    };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground/80 mb-3">{question.question}</p>
      {question.options.map((option, idx) => (
        <button
          key={idx}
          onClick={() => !showResult && onAnswer(question.id, option)}
          disabled={showResult}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm text-left transition-all ${getOptionStyle(option)}`}
        >
          <span className="flex-1">{option}</span>
          {showResult && option === question.correctAnswer && (
            <CheckCircle2 className="w-4 h-4 text-quiz-correct shrink-0" />
          )}
          {showResult && selectedAnswer === option && option !== question.correctAnswer && (
            <XCircle className="w-4 h-4 text-quiz-incorrect shrink-0" />
          )}
        </button>
      ))}
    </div>
  );
}