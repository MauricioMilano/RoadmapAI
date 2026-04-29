import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Clock, Eye, Edit, Trash2, Save, Archive, Maximize2 } from 'lucide-react';
import { ReadModeDialog } from './ReadModeDialog';

interface SavedSummary {
  topicId: string;
  topicTitle: string;
  summaryText: string;
  customPrompt?: string;
  createdAt: number;
}

interface HistoryTabProps {
  savedSummaries: SavedSummary[];
  onLoadSummary: (summary: SavedSummary) => void;
  onEditSummary: (topicId: string, newText: string) => void;
  onDeleteSummary: (topicId: string) => void;
}

export function HistoryTab({
  savedSummaries,
  onLoadSummary,
  onEditSummary,
  onDeleteSummary,
}: HistoryTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [readModeSummary, setReadModeSummary] = useState<SavedSummary | null>(null);

  const handleStartEdit = (summary: SavedSummary) => {
    setEditingId(summary.topicId);
    setEditText(summary.summaryText);
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    onEditSummary(editingId, editText);
    setEditingId(null);
    setEditText('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleUpdateFromDialog = (newText: string) => {
    if (!readModeSummary) return;
    onEditSummary(readModeSummary.topicId, newText);
    setReadModeSummary((prev) => prev ? { ...prev, summaryText: newText } : null);
  };

  const handleImprove = (instruction: string) => {
    // For now, just update the text with a note — real improvement would need generation
    if (!readModeSummary) return;
    const improved = `[Improved: ${instruction}]\n\n${readModeSummary.summaryText}`;
    handleUpdateFromDialog(improved);
  };

  if (savedSummaries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
        <div className="p-3 rounded-full bg-accent w-fit mb-3">
                  <Archive className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  Nenhum resumo salvo ainda.
                </p>
                <p className="text-xs text-muted-foreground/70 mt-1 text-center">
          Gere e salve resumos na aba "Resumo" para vê-los aqui.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {savedSummaries.map((s) => (
        <div
          key={s.topicId}
          className="p-3.5 rounded-xl bg-card border shadow-sm transition-all hover:shadow-md"
        >
          {editingId === s.topicId ? (
            <div className="space-y-2">
              <Textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="min-h-[100px] text-xs resize-none rounded-lg"
              />
              <div className="flex gap-2">
                <Button onClick={handleSaveEdit} size="sm" className="flex-1 rounded-lg gap-1">
                  <Save className="w-3 h-3" />
                  Salvar
                </Button>
                <Button variant="outline" onClick={handleCancelEdit} size="sm" className="rounded-lg">
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-foreground truncate">
                                      {s.topicTitle}
                                    </h4>
                                    <div className="flex items-center gap-1 mt-0.5">
                                      <Clock className="w-3 h-3 text-muted-foreground" />
                                      <span className="text-[10px] text-muted-foreground">
                      {new Date(s.createdAt).toLocaleDateString('pt-BR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
                <div className="flex gap-0.5 shrink-0">
                  <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-7 w-7 text-muted-foreground hover:text-indigo-600 rounded-lg"
                    onClick={() => setReadModeSummary(s)}
                    title="Abrir modo leitura"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-7 w-7 text-muted-foreground hover:text-amber-600 rounded-lg"
                    onClick={() => handleStartEdit(s)}
                    title="Editar"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-7 w-7 text-muted-foreground hover:text-red-600 rounded-lg"
                    onClick={() => onDeleteSummary(s.topicId)}
                    title="Excluir"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-foreground/70 line-clamp-2 leading-relaxed">
                {s.summaryText}
              </p>
            </>
          )}
        </div>
      ))}

      {/* Read Mode Dialog */}
      {readModeSummary && (
        <ReadModeDialog
          open={!!readModeSummary}
          onOpenChange={(open) => {
            if (!open) setReadModeSummary(null);
          }}
          summaryText={readModeSummary.summaryText}
          topicTitle={readModeSummary.topicTitle}
          onUpdateSummary={handleUpdateFromDialog}
          onImprove={handleImprove}
          isGenerating={false}
          onDelete={() => {
            onDeleteSummary(readModeSummary.topicId);
            setReadModeSummary(null);
          }}
        />
      )}
    </div>
  );
}