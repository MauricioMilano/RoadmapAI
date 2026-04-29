import { useState, useEffect, useCallback } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { TabBar, type Tab } from './TabBar';
import { SummaryTab } from './tabs/SummaryTab';
import { QuizTab } from './tabs/QuizTab';
import { FlashcardsTab } from './tabs/FlashcardsTab';
import { QuestionTab } from './tabs/QuestionTab';
import { HistoryTab } from './tabs/HistoryTab';
import { FileText, Brain, Sparkles, MessageSquare, Clock } from 'lucide-react';
import type { Topic, QuizResult } from '@/types';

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

const TABS: Tab[] = [
  { id: 'summary', label: 'Resumo', icon: FileText, color: 'text-indigo-500' },
  { id: 'quiz', label: 'Quiz', icon: Brain, color: 'text-amber-500' },
  { id: 'flashcards', label: 'Flashcards', icon: Sparkles, color: 'text-emerald-500' },
  { id: 'question', label: 'Pergunta', icon: MessageSquare, color: 'text-sky-500' },
  { id: 'history', label: 'Histórico', icon: Clock, color: 'text-slate-500' },
];

interface TopicDetailContentProps {
  topic: Topic;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onQuizComplete: (result: QuizResult) => void;
  onQuizExpand?: (topicId: string, topicTitle: string, customPrompt?: string) => void;
  onFlashcardsExpand?: (topicId: string, topicTitle: string, customPrompt?: string) => void;
  courseDescription?: string;
}

export function TopicDetailContent({
  topic,
  activeTab,
  onTabChange,
  onQuizComplete,
  onQuizExpand,
  onFlashcardsExpand,
  courseDescription,
}: TopicDetailContentProps) {
  const [savedSummaries, setSavedSummaries] = useState<SavedSummary[]>([]);

  useEffect(() => {
    setSavedSummaries(loadSummaries());
  }, [topic.id]);

  const handleSaveSummary = useCallback((summary: SavedSummary) => {
    setSavedSummaries(prev => {
      const existingIndex = prev.findIndex(s => s.topicId === summary.topicId);
      let updated: SavedSummary[];
      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], ...summary, createdAt: updated[existingIndex].createdAt };
      } else {
        updated = [...prev, summary];
      }
      saveSummaries(updated);
      return updated;
    });
  }, []);

  const handleDeleteSummary = useCallback((topicId: string) => {
    setSavedSummaries(prev => {
      const updated = prev.filter(s => s.topicId !== topicId);
      saveSummaries(updated);
      return updated;
    });
  }, []);

  const handleEditSummary = useCallback((topicId: string, newText: string) => {
    setSavedSummaries(prev => {
      const updated = prev.map(s =>
        s.topicId === topicId ? { ...s, summaryText: newText } : s
      );
      saveSummaries(updated);
      return updated;
    });
  }, []);

  const handleLoadSummary = useCallback((summary: SavedSummary) => {
    onTabChange('summary');
  }, [onTabChange]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <SummaryTab
            topicId={topic.id}
            topicTitle={topic.title}
            topicContent={topic.content}
            courseDescription={courseDescription}
            savedSummaries={savedSummaries}
            onSaveSummary={handleSaveSummary}
            onDeleteSummary={handleDeleteSummary}
          />
        );
      case 'quiz':
        return (
          <QuizTab
            topicId={topic.id}
            topicTitle={topic.title}
            topicContent={topic.content}
            courseDescription={courseDescription}
            onQuizComplete={onQuizComplete}
            onExpand={() => onQuizExpand?.(topic.id, topic.title)}
          />
        );
      case 'flashcards':
        return (
          <FlashcardsTab
            topicId={topic.id}
            topicTitle={topic.title}
            topicContent={topic.content}
            courseDescription={courseDescription}
            onExpand={() => onFlashcardsExpand?.(topic.id, topic.title)}
          />
        );
      case 'question':
        return (
          <QuestionTab
            topicId={topic.id}
            topicTitle={topic.title}
            topicContent={topic.content}
            courseDescription={courseDescription}
          />
        );
      case 'history':
        return (
          <HistoryTab
            savedSummaries={savedSummaries}
            onLoadSummary={handleLoadSummary}
            onEditSummary={handleEditSummary}
            onDeleteSummary={handleDeleteSummary}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <TabBar tabs={TABS} activeTab={activeTab} onTabChange={onTabChange} />
      <div className="mt-4">
        {renderTabContent()}
      </div>
    </>
  );
}

interface TopicDetailSheetProps {
  topic: Topic | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onQuizComplete: (result: QuizResult) => void;
  onQuizExpand?: (topicId: string, topicTitle: string, customPrompt?: string) => void;
  onFlashcardsExpand?: (topicId: string, topicTitle: string, customPrompt?: string) => void;
  courseDescription?: string;
}

export function TopicDetailSheet({
  topic,
  open,
  onOpenChange,
  activeTab,
  onTabChange,
  onQuizComplete,
  onQuizExpand,
  onFlashcardsExpand,
  courseDescription,
}: TopicDetailSheetProps) {
  if (!topic) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl flex flex-col p-0">
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-muted-foreground/30" />
        </div>

        {/* Header */}
        <div className="px-5 pb-2 shrink-0">
          <SheetHeader className="text-left space-y-1">
            <SheetTitle className="text-base font-semibold">{topic.title}</SheetTitle>
            {topic.content && (
              <SheetDescription className="text-xs text-muted-foreground line-clamp-2">
                {topic.content}
              </SheetDescription>
            )}
          </SheetHeader>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-6">
          <TopicDetailContent
            topic={topic}
            activeTab={activeTab}
            onTabChange={onTabChange}
            onQuizComplete={onQuizComplete}
            onQuizExpand={onQuizExpand}
            onFlashcardsExpand={onFlashcardsExpand}
            courseDescription={courseDescription}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export { TABS };
export type { SavedSummary };