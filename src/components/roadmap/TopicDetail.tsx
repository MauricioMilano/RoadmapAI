import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { BookOpen, Brain, Sparkles, MessageSquare, FileText, Loader2 } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { generateSummaryPrompt, generateQuizPrompt, generateFlashcardsPrompt } from '@/lib/prompts';
import type { Topic } from '@/types';

interface TopicDetailProps {
  topic: Topic | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartQuiz: (topicId: string) => void;
  onStartFlashcards: (topicId: string) => void;
  onAskQuestion: (topicId: string, topicTitle: string) => void;
}

export function TopicDetail({
  topic,
  open,
  onOpenChange,
  onStartQuiz,
  onStartFlashcards,
  onAskQuestion,
}: TopicDetailProps) {
  const { sendMessage, isLoading } = useAI();
  const [summary, setSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  if (!topic) return null;

  const handleGenerateSummary = async () => {
    if (summary) {
      setSummary(null);
      return;
    }
    setIsGeneratingSummary(true);
    const prompt = generateSummaryPrompt(topic.title, topic.content);
    const content = await sendMessage([{ role: 'user', content: prompt }]);
    if (content) setSummary(content);
    setIsGeneratingSummary(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
        <SheetHeader className="text-left">
          <SheetTitle className="text-lg">{topic.title}</SheetTitle>
          {topic.content && (
            <SheetDescription className="text-sm text-slate-600">
              {topic.content}
            </SheetDescription>
          )}
        </SheetHeader>

        <div className="mt-6 space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={handleGenerateSummary}
            disabled={isGeneratingSummary}
          >
            {isGeneratingSummary ? (
              <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
            ) : (
              <FileText className="w-4 h-4 text-indigo-500" />
            )}
            <span>{summary ? 'Hide Summary' : 'Generate Summary'}</span>
          </Button>

          {summary && (
            <div className="p-4 bg-slate-50 rounded-xl text-sm text-slate-700 leading-relaxed">
              {summary}
            </div>
          )}

          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onStartQuiz(topic.id)}
          >
            <Brain className="w-4 h-4 text-amber-500" />
            <span>Take a Quiz</span>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onStartFlashcards(topic.id)}
          >
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>Generate Flashcards</span>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onAskQuestion(topic.id, topic.title)}
          >
            <MessageSquare className="w-4 h-4 text-sky-500" />
            <span>Ask a Question</span>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}