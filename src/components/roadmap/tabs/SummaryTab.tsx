import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import ReactMarkdown from 'react-markdown';
import { useAI } from '@/hooks/useAI';
import { generateSummaryPrompt } from '@/lib/prompts';
import { Loader2, Save, Edit, Trash2, FileText, MoreHorizontal } from 'lucide-react';

interface SavedSummary {
  topicId: string;
  topicTitle: string;
  summaryText: string;
  customPrompt?: string;
  createdAt: number;
}

interface SummaryTabProps {
  topicId: string;
  topicTitle: string;
  topicContent?: string;
  savedSummaries: SavedSummary[];
  onSaveSummary: (summary: SavedSummary) => void;
  onDeleteSummary: (topicId: string) => void;
}

export function SummaryTab({
  topicId,
  topicTitle,
  topicContent,
  savedSummaries,
  onSaveSummary,
  onDeleteSummary,
}: SummaryTabProps) {
  const { sendMessage } = useAI();
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);
  const [summaryText, setSummaryText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const existingSummary = savedSummaries.find((s) => s.topicId === topicId);

  const handleGenerateSummary = async () => {
    if (generatedSummary && !isEditing) {
      setGeneratedSummary(null);
      return;
    }

    setIsGenerating(true);
    const basePrompt = generateSummaryPrompt(topicTitle, topicContent);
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
    const newSummary: SavedSummary = {
      topicId,
      topicTitle,
      summaryText,
      customPrompt: customPrompt || undefined,
      createdAt: existingSummary?.createdAt || Date.now(),
    };
    onSaveSummary(newSummary);
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDeleteSummary(topicId);
    setGeneratedSummary(null);
    setSummaryText('');
  };

  const handleEdit = () => setIsEditing(true);

  const handleCancelEditing = () => {
    setSummaryText(generatedSummary || '');
    setIsEditing(false);
  };

  return (
    <div className="space-y-4">
      {/* Custom prompt */}
      <Textarea
        placeholder="Prompt personalizado para refinar o resumo (opcional)"
        value={customPrompt}
        onChange={(e) => setCustomPrompt(e.target.value)}
        className="min-h-[52px] text-xs resize-none rounded-xl border-slate-200 focus:border-indigo-300"
      />

      {/* Generate button */}
      <Button
        variant="outline"
        className="w-full justify-start gap-2.5 h-11 rounded-xl border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700"
        onClick={handleGenerateSummary}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
        ) : (
          <FileText className="w-4 h-4 text-indigo-500" />
        )}
        <span className="text-sm">
          {isGenerating
            ? 'Gerando...'
            : generatedSummary
            ? 'Esconder Resumo'
            : 'Gerar Explicação do Professor'}
        </span>
      </Button>

      {/* Generated summary card */}
      {generatedSummary && (
        <div className="relative p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
          {/* Dropdown menu */}
          <div className="absolute top-3 right-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white/60">
                  <MoreHorizontal className="w-4 h-4 text-slate-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-lg border-slate-200">
                {isEditing ? (
                  <DropdownMenuItem onClick={handleSave} className="gap-2 cursor-pointer">
                    <Save className="w-3.5 h-3.5 text-emerald-600" />
                    Salvar
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={handleEdit} className="gap-2 cursor-pointer">
                    <Edit className="w-3.5 h-3.5 text-indigo-600" />
                    Editar
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleDelete} className="gap-2 cursor-pointer text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                  Excluir
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Summary content */}
          {isEditing ? (
            <Textarea
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              className="min-h-[160px] text-sm leading-relaxed bg-white/80 resize-none rounded-lg border-indigo-300"
            />
          ) : (
            <div className="prose prose-sm prose-indigo max-w-none text-slate-700 pr-10">
              <ReactMarkdown>{summaryText}</ReactMarkdown>
            </div>
          )}
        </div>
      )}

      {/* Existing saved summary indicator */}
      {existingSummary && !generatedSummary && (
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <FileText className="w-3 h-3" />
            Você tem um resumo salvo para este tópico. Gere um novo ou carregue da aba Histórico.
          </p>
        </div>
      )}
    </div>
  );
}