import { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { LessonItem } from './LessonItem';
import type { Module } from '@/types';

interface ModuleCardProps {
  module: Module;
  roadmapId: string;
  onToggleTopic: (moduleId: string, lessonId: string, topicId: string) => void;
  onStudyTopic: (topicId: string, topicTitle: string, tab?: string) => void;
  onQuizTopic: (topicId: string, topicTitle: string) => void;
  onFlashcardsTopic: (topicId: string, topicTitle: string) => void;
}

export function ModuleCard({
  module,
  roadmapId,
  onToggleTopic,
  onStudyTopic,
  onQuizTopic,
  onFlashcardsTopic,
}: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const totalTopics = module.lessons.reduce((sum, l) => sum + l.topics.length, 0);
  const completedTopics = module.lessons.reduce(
    (sum, l) => sum + l.topics.filter(t => t.completed).length,
    0
  );
  const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <div className="bg-card rounded-xl border overflow-hidden transition-all duration-200">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-start gap-3 p-4 text-left hover:bg-accent transition-colors"
          >
            <div className="mt-0.5">
              {module.completed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground/40" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-medium text-foreground text-sm leading-snug">
                  {module.title}
                </h3>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </div>
              {module.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{module.description}</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <Progress value={progress} className="h-1.5 flex-1" />
                <span className="text-[10px] font-medium text-muted-foreground tabular-nums">
                  {completedTopics}/{totalTopics}
                </span>
              </div>
            </div>
          </button>
    
          {isExpanded && (
            <div className="border-t">
          {module.lessons.map(lesson => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              moduleId={module.id}
              roadmapId={roadmapId}
              onToggleTopic={onToggleTopic}
              onStudyTopic={onStudyTopic}
              onQuizTopic={onQuizTopic}
              onFlashcardsTopic={onFlashcardsTopic}
            />
          ))}
        </div>
      )}
    </div>
  );
}