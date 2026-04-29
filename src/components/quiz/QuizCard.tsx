import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { MultipleChoice } from './MultipleChoice';
import { EssayQuestion } from './EssayQuestion';
import { useAI } from '@/hooks/useAI';
import { X, ChevronLeft, ChevronRight, Loader2, Trophy } from 'lucide-react';
import type { Question, QuizResult } from '@/types';

interface QuizCardProps {
  questions: Question[];
  topicId: string;
  onComplete: (result: QuizResult) => void;
  onClose: () => void;
}

export function QuizCard({ questions, topicId, onComplete, onClose }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const { sendMessage, isLoading } = useAI();

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = useCallback(
    async (questionId: string, answer: string) => {
      const newAnswers = { ...answers, [questionId]: answer };
      setAnswers(newAnswers);

      // If essay, get AI feedback
      const question = questions.find(q => q.id === questionId);
      if (question?.type === 'essay') {
        const prompt = `Evaluate this answer to the question: "${question.question}"\n\nStudent's answer: "${answer}"\n\nProvide brief constructive feedback (2-3 sentences).`;
        const content = await sendMessage([{ role: 'user', content: prompt }]);
        if (content) {
          setFeedback(prev => ({ ...prev, [questionId]: content }));
        }
      }
    },
    [answers, questions, sendMessage]
  );

  const handleNext = () => {
    if (isLastQuestion) {
      finishQuiz();
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const finishQuiz = () => {
    const results = questions.map(q => ({
      questionId: q.id,
      answer: answers[q.id] || '',
      correct: q.type === 'multiple-choice' ? answers[q.id] === q.correctAnswer : true,
    }));
    const score = results.filter(r => r.correct).length;

    onComplete({
      id: crypto.randomUUID?.() || `${Date.now()}`,
      quizId: topicId,
      topicId,
      answers: results,
      score,
      total: questions.length,
      timestamp: Date.now(),
    });

    setShowResults(true);
  };

  if (showResults) {
      const correctCount = questions.filter(
        (q, i) => q.type === 'multiple-choice' ? answers[q.id] === q.correctAnswer : true
      ).length;

    return (
      <div className="fixed inset-0 z-50 bg-background flex flex-col">
              <div className="flex items-center justify-center flex-1 px-6">
                <div className="text-center max-w-sm">
                  <div className="p-4 rounded-full bg-primary/20 w-fit mx-auto mb-4">
                                                        <Trophy className="w-8 h-8 text-primary" />
                                                      </div>
                                    <h2 className="text-xl font-bold text-foreground mb-2">Quiz Complete!</h2>
                                    <p className="text-4xl font-bold text-primary mb-2">
                    {correctCount}/{questions.length}
                  </p>
                  <p className="text-sm text-muted-foreground mb-6">
              {correctCount === questions.length
                ? 'Perfect score! Excellent work!'
                : correctCount >= questions.length / 2
                ? 'Good job! Keep practicing.'
                : 'Keep studying and try again!'}
            </p>
            <Button onClick={onClose} className="rounded-xl">
              Close
            </Button>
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
              {currentIndex + 1} of {questions.length}
            </span>
            <div className="w-7" />
          </div>

      <div className="px-4 pt-2">
        <Progress value={progress} className="h-1" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {currentQuestion.type === 'multiple-choice' ? (
          <MultipleChoice
            question={currentQuestion}
            onAnswer={handleAnswer}
            showResult={false}
            selectedAnswer={answers[currentQuestion.id]}
          />
        ) : (
          <EssayQuestion
            question={currentQuestion}
            onAnswer={handleAnswer}
            showResult={!!answers[currentQuestion.id]}
            feedback={feedback[currentQuestion.id]}
          />
        )}
      </div>

      <div className="px-4 py-3 border-t">
        <Button
          onClick={handleNext}
          className="w-full rounded-xl"
          disabled={!answers[currentQuestion.id] || isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
}