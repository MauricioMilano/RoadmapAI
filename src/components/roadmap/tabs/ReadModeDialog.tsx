"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import ReactMarkdown from "react-markdown";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Loader2,
  Edit,
  Save,
  X,
  Sparkles,
  FileText,
  Trash2,
} from "lucide-react";

const improvementOptions = [
  { label: "Simplify", instruction: "Rewrite this in simpler language, making it easy for a beginner to understand." },
  { label: "Elaborate", instruction: "Expand on this explanation with more details, examples, and nuance." },
  { label: "Make Concise", instruction: "Condense this to the essential points, removing any fluff." },
  { label: "Traduzir para Português", instruction: "Traduza este texto para português." },
  { label: "Translate to English", instruction: "Translate this text to English (if it's not already)." },
];

interface ReadModeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  summaryText: string;
  topicTitle: string;
  onUpdateSummary: (newText: string) => void;
  onImprove: (instruction: string) => void;
  isGenerating: boolean;
  onDelete: () => void;
}

export function ReadModeDialog({
  open,
  onOpenChange,
  summaryText,
  topicTitle,
  onUpdateSummary,
  onImprove,
  isGenerating,
  onDelete,
}: ReadModeDialogProps) {
  const [localText, setLocalText] = useState(summaryText);
  const [isEditing, setIsEditing] = useState(false);

  // Sync external text changes (e.g. after generation) into local state
  useEffect(() => {
    setLocalText(summaryText);
  }, [summaryText]);

  const handleSave = () => {
    onUpdateSummary(localText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setLocalText(summaryText);
    setIsEditing(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 gap-0 rounded-2xl border overflow-hidden">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-indigo-500" />
                      <DialogTitle className="text-lg font-semibold text-foreground">
                        {topicTitle}
                      </DialogTitle>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-full hover:bg-accent"
                      onClick={() => onOpenChange(false)}
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </div>
                </DialogHeader>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {isEditing ? (
            <Textarea
              value={localText}
              onChange={(e) => setLocalText(e.target.value)}
              className="min-h-[400px] text-sm leading-relaxed resize-none rounded-xl border-indigo-300 focus:border-indigo-400"
            />
          ) : (
            <div className="prose prose-sm prose-indigo max-w-none text-foreground/80">
              <ReactMarkdown
                components={{
                  code({ node, className, children, ...rest }) {
                    const inline = (rest as any).inline;
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 overflow-x-auto text-sm">
                        <code className={className} {...rest}>
                          {children}
                        </code>
                      </pre>
                    ) : (
                      <code className="bg-accent px-1.5 py-0.5 rounded text-sm" {...rest}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {localText}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {/* Actions bar */}
        <div className="px-6 py-4 border-t flex items-center justify-between gap-2 shrink-0 bg-accent/50">
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button
                  onClick={handleSave}
                  className="h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save
                </Button>
                <Button
                                  variant="outline"
                                  onClick={handleCancel}
                                  className="h-9 rounded-xl border hover:bg-accent gap-2"
                >
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button
                                  variant="outline"
                                  onClick={() => setIsEditing(true)}
                                  className="h-9 rounded-xl border hover:border-indigo-300 hover:bg-indigo-950/30 gap-2"
                >
                  <Edit className="w-4 h-4 text-indigo-500" />
                  Edit
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                                          variant="outline"
                                          disabled={isGenerating}
                                          className="h-9 rounded-xl border hover:border-indigo-300 hover:bg-indigo-950/30 gap-2"
                    >
                      {isGenerating ? (
                        <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-amber-500" />
                      )}
                      Improve
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                                      align="start"
                                      className="rounded-xl border w-56"
                  >
                    {improvementOptions.map((opt) => (
                      <DropdownMenuItem
                        key={opt.label}
                        onClick={() => onImprove(opt.instruction)}
                        className="gap-2 cursor-pointer text-sm"
                      >
                        {opt.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                                  variant="ghost"
                                  onClick={onDelete}
                                  className="h-9 rounded-xl text-red-600 hover:bg-red-950/30 gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}