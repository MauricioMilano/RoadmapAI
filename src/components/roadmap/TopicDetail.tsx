import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { BookOpen, Brain, Sparkles, MessageSquare, FileText, Loader2, Save, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { generateSummaryPrompt } from '@/lib/prompts';
import type { Topic } from '@/types';

interface SavedSummary {
  topicId: string;
  topicTitle: string;
  summaryText: string;
  customPrompt?: string;
  createdAt: number;
}

const STORAGE_KEY = 'course-summaries';

function loadSummaries(): SavedSummary[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSummaries(summaries: SavedSummary[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(summaries));
}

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
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedSummaries, setSavedSummaries] = useState<SavedSummary[]>([]);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    setSavedSummaries(loadSummaries());
  }, [open]);

  if (!topic) return null;

  const isSavedForThisTopic = savedSummaries.some((s) => s.topicId === topic.id);

  const handleGenerateSummary = async () => {
    if (generatedSummary && !isEditing) {
      setGeneratedSummary(null);
      return;
    }

    setIsGenerating(true);
    // Generate base prompt and append custom prompt if provided
    const basePrompt = generateSummaryPrompt(topic.title, topic.content);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    const content = await sendMessage([{ role: 'user', content: finalPrompt }]);
    if (content) {
      setGeneratedSummary(content);
      setSummaryText(content);
      setIsEditing(false);
    }
    setIsGenerating(false);
  };

  const handleSave = () => {
    const existingIndex = savedSummaries.findIndex((s) => s.topicId === topic.id);
    const newSummary: SavedSummary = {
      topicId: topic.id,
      topicTitle: topic.title,
      summaryText: summaryText,
      customPrompt: customPrompt || undefined,
      createdAt: Date.now(),
    };
    let updated: SavedSummary[];
    if (existingIndex >= 0) {
      updated = [...savedSummaries];
      updated[existingIndex] = { ...updated[existingIndex], ...newSummary, createdAt: updated[existingIndex].createdAt };
    } else {
      updated = [...savedSummaries, newSummary];
    }
    setSavedSummaries(updated);
    saveSummaries(updated);
    setIsEditing(false);
  };

  const handleDelete = () => {
    const updated = savedSummaries.filter((s) => s.topicId !== topic.id);
    setSavedSummaries(updated);
    saveSummaries(updated);
    setGeneratedSummary(null);
    setSummaryText('');
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEditing = () => {
    setSummaryText(generatedSummary || '');
    setIsEditing(false);
  };

  const handleDeleteSaved = (topicId: string) => {
    const updated = savedSummaries.filter((s) => s.topicId !== topicId);
    setSavedSummaries(updated);
    saveSummaries(updated);
    if (topicId === topic.id) {
      setGeneratedSummary(null);
      setSummaryText('');
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl overflow-y-auto">
        <SheetHeader className="text-left">
          <SheetTitle className="text-lg">{topic.title}</SheetTitle>
          {topic.content && (
            <SheetDescription className="text-sm text-slate-600">
              {topic.content}
            </SheetDescription>
          )}
        </SheetHeader>

        {/* Prompt personalizado */}
        {!generatedSummary && (
          <div className="mt-4">
            <Textarea
              placeholder="Digite um prompt personalizado para refinar o resumo (opcional)"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="min-h-[60px] text-sm"
            />
          </div>
        )}

        <div className="mt-4 space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={handleGenerateSummary}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
            ) : (
              <FileText className="w-4 h-4 text-indigo-500" />
            )}
            <span>
              {isGenerating
                ? 'Gerando...'
                : generatedSummary
                ? 'Esconder Resumo'
                : 'Gerar Resumo'}
            </span>
          </Button>

          {/* Resumo gerado / editável */}
          {generatedSummary && (
            <div className="space-y-3">
              <Textarea
                readOnly={!isEditing}
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                className="min-h-[120px] text-sm"
              />
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button onClick={handleSave} className="flex-1 gap-2" size="sm">
                      <Save className="w-4 h-4" />
                      Salvar
                    </Button>
                    <Button variant="outline" onClick={handleCancelEditing} size="sm">
                      Cancelar
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" onClick={handleEdit} className="flex-1 gap-2" size="sm">
                      <Edit className="w-4 h-4" />
                      Editar
                    </Button>
                    <Button variant="destructive" onClick={handleDelete} size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Botões originais */}
          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onStartQuiz(topic.id)}
          >
            <Brain className="w-4 h-4 text-amber-500" />
            <span>Fazer um Quiz</span>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onStartFlashcards(topic.id)}
          >
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>Gerar Flashcards</span>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-12"
            onClick={() => onAskQuestion(topic.id, topic.title)}
          >
            <MessageSquare className="w-4 h-4 text-sky-500" />
            <span>Fazer uma Pergunta</span>
          </Button>

          {/* Botão para ver resumos salvos */}
          {savedSummaries.length > 0 && (
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 h-12 text-slate-500"
              onClick={() => setShowSaved(!showSaved)}
            >
              {showSaved ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
              <span>Resumos Salvos ({savedSummaries.length})</span>
            </Button>
          )}

          {showSaved && savedSummaries.length > 0 && (
            <div className="space-y-2 mt-2">
              {savedSummaries.map((s) => (
                <div
                  key={s.topicId}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-slate-700 truncate">{s.topicTitle}</span>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-slate-400 hover:text-red-500"
                        onClick={() => handleDeleteSaved(s.topicId)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-slate-500 line-clamp-2">{s.summaryText}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}