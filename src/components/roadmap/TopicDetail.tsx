import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { BookOpen, Brain, Sparkles, MessageSquare, FileText, Loader2, Save, Edit, Trash2, Eye, EyeOff, List, X } from 'lucide-react';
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
  onStartQuiz: (topicId: string, topicTitle: string, customPrompt?: string) => void;
  onStartFlashcards: (topicId: string, topicTitle: string, customPrompt?: string) => void;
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
  const { sendMessage } = useAI();
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedSummaries, setSavedSummaries] = useState<SavedSummary[]>([]);
  const [showSavedDialog, setShowSavedDialog] = useState(false);

  useEffect(() => {
    setSavedSummaries(loadSummaries());
  }, [open]);

  if (!topic) return null;

  const handleGenerateSummary = async () => {
    if (generatedSummary && !isEditing) {
      setGeneratedSummary(null);
      return;
    }

    setIsGenerating(true);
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
    <>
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
          <div className="mt-4">
            <Textarea
              placeholder="Digite um prompt personalizado para refinar o resumo, quiz ou flashcards (opcional)"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="min-h-[60px] text-sm"
            />
          </div>

          <div className="mt-4 space-y-3">
            {/* Gerar Resumo */}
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
                  : 'Gerar Resumo (Professor)'}
              </span>
            </Button>

            {/* Resumo gerado / editável */}
            {generatedSummary && (
              <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">
                    Resumo do Professor
                  </span>
                  <div className="flex gap-1">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} size="sm" className="gap-1.5 h-8">
                          <Save className="w-3.5 h-3.5" />
                          Salvar
                        </Button>
                        <Button variant="outline" onClick={handleCancelEditing} size="sm" className="h-8">
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" size="sm" onClick={handleEdit} className="gap-1.5 h-8">
                          <Edit className="w-3.5 h-3.5" />
                          Editar
                        </Button>
                        <Button variant="destructive" size="sm" onClick={handleDelete} className="h-8">
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <Textarea
                  readOnly={!isEditing}
                  value={summaryText}
                  onChange={(e) => setSummaryText(e.target.value)}
                  className="min-h-[150px] text-sm leading-relaxed bg-white resize-none"
                />
              </div>
            )}

            {/* Quiz */}
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-12"
              onClick={() => onStartQuiz(topic.id, topic.title, customPrompt || undefined)}
            >
              <Brain className="w-4 h-4 text-amber-500" />
              <span>Fazer um Quiz</span>
            </Button>

            {/* Flashcards */}
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-12"
              onClick={() => onStartFlashcards(topic.id, topic.title, customPrompt || undefined)}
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
                onClick={() => setShowSavedDialog(true)}
              >
                <List className="w-4 h-4" />
                <span>Ver Resumos Salvos ({savedSummaries.length})</span>
              </Button>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Modal de resumos salvos */}
      <Dialog open={showSavedDialog} onOpenChange={setShowSavedDialog}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Resumos Salvos</DialogTitle>
            <DialogDescription>
              Todos os resumos que você salvou para este curso.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {savedSummaries.map((s) => (
              <div
                key={s.topicId}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate">{s.topicTitle}</p>
                    <p className="text-xs text-slate-400">
                      Salvo em {new Date(s.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      handleDeleteSaved(s.topicId);
                    }}
                    className="p-1 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-slate-600 line-clamp-3 whitespace-pre-line">{s.summaryText}</p>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSavedDialog(false)}>
              Fechar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}