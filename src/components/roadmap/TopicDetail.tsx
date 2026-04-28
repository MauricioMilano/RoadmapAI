import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { BookOpen, Brain, Sparkles, MessageSquare, FileText, Loader2, Save, Edit, Trash2, Eye, EyeOff, List, Clock, ChevronRight } from 'lucide-react';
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
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [editingSavedId, setEditingSavedId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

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

  const handleEditSaved = (summary: SavedSummary) => {
    setEditingSavedId(summary.topicId);
    setEditText(summary.summaryText);
  };

  const handleSaveEdit = () => {
    if (!editingSavedId) return;
    const updated = savedSummaries.map((s) =>
      s.topicId === editingSavedId ? { ...s, summaryText: editText } : s
    );
    setSavedSummaries(updated);
    saveSummaries(updated);
    setEditingSavedId(null);
    setEditText('');
  };

  const handleCancelEdit = () => {
    setEditingSavedId(null);
    setEditText('');
  };

  const handleLoadSummary = (summary: SavedSummary) => {
    setGeneratedSummary(summary.summaryText);
    setSummaryText(summary.summaryText);
    setIsEditing(false);
    setShowSavedModal(false);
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
                  : 'Gerar Explicação do Professor'}
              </span>
            </Button>

            {/* Resumo gerado / editável */}
            {generatedSummary && (
              <div className="space-y-3">
                <div className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
                  <Textarea
                    readOnly={!isEditing}
                    value={summaryText}
                    onChange={(e) => setSummaryText(e.target.value)}
                    className={`min-h-[180px] text-sm leading-relaxed bg-white/80 ${
                      isEditing ? 'border-indigo-300' : 'border-transparent'
                    }`}
                  />
                </div>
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
                onClick={() => setShowSavedModal(true)}
              >
                <List className="w-4 h-4" />
                <span>Ver Resumos Salvos ({savedSummaries.length})</span>
              </Button>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Modal de Resumos Salvos */}
      <Dialog open={showSavedModal} onOpenChange={setShowSavedModal}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Resumos Salvos</DialogTitle>
            <DialogDescription>
              Todos os resumos que você salvou durante este curso.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-2">
            {savedSummaries.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">
                Nenhum resumo salvo ainda.
              </p>
            ) : (
              savedSummaries.map((s) => (
                <div
                  key={s.topicId}
                  className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm"
                >
                  {editingSavedId === s.topicId ? (
                    <div className="space-y-2">
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="min-h-[120px] text-sm"
                      />
                      <div className="flex gap-2">
                        <Button onClick={handleSaveEdit} size="sm" className="flex-1">
                          <Save className="w-3.5 h-3.5 mr-1.5" />
                          Salvar
                        </Button>
                        <Button variant="outline" onClick={handleCancelEdit} size="sm">
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-slate-900 truncate">
                            {s.topicTitle}
                          </h4>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <Clock className="w-3 h-3 text-slate-400" />
                            <span className="text-[10px] text-slate-400">
                              {new Date(s.createdAt).toLocaleDateString('pt-BR', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-slate-400 hover:text-indigo-600"
                            onClick={() => handleLoadSummary(s)}
                            title="Carregar este resumo"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-slate-400 hover:text-amber-600"
                            onClick={() => handleEditSaved(s)}
                            title="Editar"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-slate-400 hover:text-red-600"
                            onClick={() => handleDeleteSaved(s.topicId)}
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {s.summaryText}
                      </p>
                    </>
                  )}
                </div>
              ))
            )}
          </div>

          <DialogFooter className="mt-2">
            <Button variant="outline" onClick={() => setShowSavedModal(false)}>
              Fechar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}