import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAI } from '@/hooks/useAI';
import { answerQuestionPrompt } from '@/lib/prompts';
import { Loader2, MessageSquare, Send } from 'lucide-react';

interface QuestionTabProps {
  topicId: string;
  topicTitle: string;
  topicContent?: string;
  courseDescription?: string;
}

export function QuestionTab({
  topicId,
  topicTitle,
  topicContent,
  courseDescription,
}: QuestionTabProps) {
  const { sendMessage } = useAI();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setIsLoading(true);
    const prompt = answerQuestionPrompt(question, topicContent || topicTitle, courseDescription);
    const content = await sendMessage([{ role: 'user', content: prompt }]);
    if (content) {
      setAnswer(content);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Textarea
          placeholder="Digite sua pergunta sobre este tópico..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-h-[80px] text-sm resize-none rounded-xl border focus:border-sky-300"
        />
        <Button
          onClick={handleAsk}
          disabled={!question.trim() || isLoading}
          className="w-full rounded-xl gap-1.5"
          size="sm"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-3.5 h-3.5" />
          )}
          {isLoading ? 'Perguntando...' : 'Perguntar'}
        </Button>
      </div>

      {answer && (
        <div className="p-4 bg-gradient-to-br from-sky-950/40 to-blue-950/40 rounded-xl border border-sky-900/50">
                  <div className="flex items-center gap-1.5 mb-2">
                    <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                    <span className="text-xs font-medium text-sky-400">Resposta</span>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}