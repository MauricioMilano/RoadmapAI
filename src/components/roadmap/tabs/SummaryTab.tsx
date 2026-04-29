import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import ReactMarkdown from "react-markdown";
import { useGeneration } from "@/contexts/GenerationContext";
import { generateSummaryPrompt } from "@/lib/prompts";
import {
  Loader2,
  Save,
  Edit,
  Trash2,
  FileText,
  MoreHorizontal,
  Maximize2,
} from "lucide-react";
import { ReadModeDialog } from "./ReadModeDialog";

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
  courseDescription?: string;
  savedSummaries: SavedSummary[];
  onSaveSummary: (summary: SavedSummary) => void;
  onDeleteSummary: (topicId: string) => void;
}

export function SummaryTab({
  topicId,
  topicTitle,
  topicContent,
  courseDescription,
  savedSummaries,
  onSaveSummary,
  onDeleteSummary,
}: SummaryTabProps) {
  const { getGeneration, startGeneration, clearGeneration } = useGeneration();
  const [customPrompt, setCustomPrompt] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [readModeOpen, setReadModeOpen] = useState(false);

  const generation = getGeneration(topicId, "summary");
  const isGenerating = generation?.isLoading ?? false;
  const generatedSummary = generation?.result as string | undefined;

  const existingSummary = savedSummaries.find((s) => s.topicId === topicId);

  // When generation finishes, auto-save to history
  useEffect(() => {
    if (generatedSummary && !isGenerating) {
      setSummaryText(generatedSummary);
      setIsEditing(false);
      const newSummary: SavedSummary = {
        topicId,
        topicTitle,
        summaryText: generatedSummary,
        customPrompt: customPrompt || undefined,
        createdAt: existingSummary?.createdAt || Date.now(),
      };
      onSaveSummary(newSummary);
    }
  }, [generatedSummary, isGenerating]);

  const handleGenerateSummary = async () => {
    if (generatedSummary && !isEditing) {
      // Hide the current summary (clear from context)
      clearGeneration(topicId, "summary");
      setSummaryText("");
      return;
    }
    const basePrompt = generateSummaryPrompt(topicTitle, topicContent, courseDescription);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    await startGeneration(topicId, "summary", finalPrompt);
  };

  const handleImprove = (instruction: string) => {
    // Trigger generation with the improvement instruction
    const basePrompt = generateSummaryPrompt(topicTitle, topicContent, courseDescription);
    const finalPrompt = `${basePrompt}\n\nImprove the text with the following instruction: ${instruction}\n\nCurrent text:\n${summaryText}`;
    startGeneration(topicId, "summary", finalPrompt);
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
    clearGeneration(topicId, "summary");
    setSummaryText("");
  };

  const handleEdit = () => setIsEditing(true);

  const handleCancelEditing = () => {
    setSummaryText(generatedSummary || "");
    setIsEditing(false);
  };

  const handleUpdateFromDialog = (newText: string) => {
    setSummaryText(newText);
    onSaveSummary({
      topicId,
      topicTitle,
      summaryText: newText,
      customPrompt: customPrompt || undefined,
      createdAt: existingSummary?.createdAt || Date.now(),
    });
  };

  return (
    <div className="space-y-4">
      <Textarea
              placeholder="Custom prompt to refine the summary (optional)"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="min-h-[52px] text-xs resize-none rounded-xl border focus:border-primary"
            />
      
            <Button
              variant="outline"
              className="w-full justify-start gap-2.5 h-11 rounded-xl border hover:border-primary hover:bg-primary/10 text-foreground/80"
              onClick={handleGenerateSummary}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
              ) : (
                <FileText className="w-4 h-4 text-primary" />
              )}
        <span className="text-sm">
          {isGenerating
            ? "Generating..."
            : generatedSummary
            ? "Hide Summary"
            : "Generate Teacher Explanation"}
        </span>
      </Button>

      {generatedSummary && (
        <div className="relative p-4 bg-gradient-to-br from-summary to-summary rounded-xl border-summary">
          <div className="absolute top-3 right-3 flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full hover:bg-accent"
              onClick={() => setReadModeOpen(true)}
            >
              <Maximize2 className="w-4 h-4 text-muted-foreground" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white/60">
                  <MoreHorizontal className="w-4 h-4 text-icon-muted" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-lg border">
                {isEditing ? (
                  <DropdownMenuItem onClick={handleSave} className="gap-2 cursor-pointer">
                                      <Save className="w-3.5 h-3.5 text-icon-secondary" />
                                      Save
                                    </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={handleEdit} className="gap-2 cursor-pointer">
                                      <Edit className="w-3.5 h-3.5 text-icon-primary" />
                                      Edit
                                    </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleDelete} className="gap-2 cursor-pointer text-destructive">
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {isEditing ? (
            <Textarea
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              className="min-h-[160px] text-sm leading-relaxed bg-card/80 resize-none rounded-lg border"
            />
          ) : (
            <div className="prose prose-sm prose-indigo max-w-none text-foreground/80 pr-10">
              <ReactMarkdown>{summaryText}</ReactMarkdown>
            </div>
          )}
        </div>
      )}

      {existingSummary && !generatedSummary && (
        <div className="p-3 bg-accent rounded-xl border">
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <FileText className="w-3 h-3" />
            You have a saved summary for this topic. Generate a new one or load from History tab.
          </p>
        </div>
      )}

      {/* Read Mode Dialog */}
      <ReadModeDialog
        open={readModeOpen}
        onOpenChange={setReadModeOpen}
        summaryText={summaryText}
        topicTitle={topicTitle}
        onUpdateSummary={handleUpdateFromDialog}
        onImprove={handleImprove}
        isGenerating={isGenerating}
        onDelete={() => {
          setReadModeOpen(false);
          handleDelete();
        }}
      />
    </div>
  );
}