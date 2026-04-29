import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Loader2 } from 'lucide-react';
import type { Question } from '@/types';

interface EssayQuestionProps {
  question: Question;
  onAnswer: (questionId: string, answer: string) => void;
  showResult?: boolean;
  feedback?: string;
}

export function EssayQuestion({ question, onAnswer, showResult, feedback }: EssayQuestionProps) {
  const [answer, setAnswer] = useState(question.userAnswer || '');

  const handleSubmit = () => {
    if (!answer.trim()) return;
    onAnswer(question.id, answer);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-foreground/80">{question.question}</p>
      {!showResult ? (
        <div className="space-y-2">
          <Textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder="Type your answer..."
            className="min-h-[100px] resize-none"
          />
          <Button
            onClick={handleSubmit}
            disabled={!answer.trim()}
            size="sm"
            className="rounded-xl"
          >
            <Send className="w-3.5 h-3.5 mr-1.5" />
            Submit Answer
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="p-3 bg-accent rounded-xl text-sm text-foreground/80">
                      <p className="font-medium text-xs text-muted-foreground mb-1">Your answer:</p>
            {answer}
          </div>
          {feedback && (
            <div className="p-3 bg-indigo-950/30 rounded-xl text-sm text-indigo-300">
                          <p className="font-medium text-xs text-indigo-400 mb-1">Feedback:</p>
              {feedback}
            </div>
          )}
        </div>
      )}
    </div>
  );
}