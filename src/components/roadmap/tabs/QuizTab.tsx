import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { MultipleChoice } from '@/components/quiz/MultipleChoice';
import { EssayQuestion } from '@/components/quiz/EssayQuestion';
import { useAI } from '@/hooks/useAI';
import { generateQuizPrompt } from '@/lib/prompts';
import { Loader2, Brain, ChevronLeft, ChevronRight, Trophy, Maximize2 } from 'lucide-react';
import type { Question, QuizResult } from '@/types';

interface QuizTabProps {
  topicId: string;
  topicTitle: string;
  topicContent?: string;
  onQuizComplete: (result: QuizResult) => void;
  onExpand?: () => void;
}

export function QuizTab({
  topicId,
  topicTitle,
  topicContent,
  onQuizComplete,
  onExpand,
}: QuizTabProps) {
  const { sendMessage } = useAI();
  const [customPrompt, setCustomPrompt] = useState('');
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const basePrompt = generateQuizPrompt(topicTitle, topicContent);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    const content = await sendMessage([{ role: 'user', content: finalPrompt }]);

    if (content) {
      try {
        const parsed = JSON.parse(content);
        const withIds: Question[] = parsed.map((q: any, i: number) => ({
          id: `${topicId}-q-${i}`,
          type: q.type,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
        }));
        setQuestions(withIds);
        setCurrentIndex(0);
        setAnswers({});
        setFeedback({});
        setShowResults(false);
      } catch {
        const match = content.match(/\[[\s\S]*\]/);
        if (match) {
          try {
            const parsed = JSON.parse(match[0]);
            const withIds: Question[] = parsed.map((q: any, i: number) => ({
              id: `${topicId}-q-${i}`,
              type: q.type,
              question: q.question,
              options: q.options,
              correctAnswer: q.correctAnswer,
            }));
            setQuestions(withIds);
            setCurrentIndex(0);
            setAnswers({});
            setFeedback({});
            setShowResults(false);
          } catch {}
        }
      }
    }
    setIsGenerating(false);
  };

  const handleAnswer = useCallback(
    async (questionId: string, answer: string) => {
      const newAnswers = { ...answers, [questionId]: answer };
      setAnswers(newAnswers);

      const question = questions?.find(q => q.id === questionId);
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
    if (currentIndex === (questions?.length || 0) - 1) {
      finishQuiz();
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const finishQuiz = () => {
    if (!questions) return;
    const results = questions.map(q => ({
      questionId: q.id,
      answer: answers[q.id] || '',
      correct: q.type === 'multiple-choice' ? answers[q.id] === q.correctAnswer : true,
    }));
    const score = results.filter(r => r.correct).length;

    onQuizComplete({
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

  const handleReset = () => {
    setQuestions(null);
    setCurrentIndex(0);
    setAnswers({});
    setFeedback({});
    setShowResults(false);
  };

  if (showResults && questions) {
    const correctCount = questions.filter(
      q => q.type === 'multiple-choice' ? answers[q.id] === q.correctAnswer : true
    ).length;

    return (
      <div className="flex flex-col items-center justify-center py-8 px-4">
        <div className="p-4 rounded-full bg-indigo-50 w-fit mb-4">
          <Trophy className="w-8 h-8 text-indigo-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">Quiz Complete!</h3>
        <p className="text-3xl font-bold text-indigo-600 mb-1">
          {correctCount}/{questions.length}
        </p>
        <p className="text-xs text-slate-500 mb-5">
          {correctCount === questions.length
            ? 'Perfect score! Excellent work!'
            : correctCount >= questions.length / 2
            ? 'Good job! Keep practicing.'
            : 'Keep studying and try again!'}
        </p>
        <div className="flex gap-2">
          <Button onClick={handleReset} variant="outline" size="sm" className="rounded-xl">
            New Quiz
          </Button>
        </div>
      </div>
    );
  }

  if (questions && questions.length > 0) {
    const currentQuestion = questions[currentIndex];
    const progress = ((currentIndex + 1) / questions.length) * 100;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">
            {currentIndex + 1} of {questions.length}
          </span>
          {onExpand && (
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg" onClick={onExpand}>
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
            </Button>
          )}
        </div>
        <Progress value={progress} className="h-1" />

        <div className="min-h-[120px]">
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

        <Button
          onClick={handleNext}
          className="w-full rounded-xl"
          size="sm"
          disabled={!answers[currentQuestion.id]}
        >
          {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Prompt personalizado para o quiz (opcional)"
        value={customPrompt}
        onChange={(e) => setCustomPrompt(e.target.value)}
        className="min-h-[52px] text-xs resize-none rounded-xl border-slate-200 focus:border-amber-300"
      />

      <Button
        variant="outline"
        className="w-full justify-start gap-2.5 h-11 rounded-xl border-slate-200 hover:border-amber-300 hover:bg-amber-50/50 text-slate-700"
        onClick={handleGenerate}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
        ) : (
          <Brain className="w-4 h-4 text-amber-500" />
        )}
        <span className="text-sm">
          {isGenerating ? 'Gerando quiz...' : 'Gerar Quiz'}
        </span>
      </Button>
    </div>
  );
}