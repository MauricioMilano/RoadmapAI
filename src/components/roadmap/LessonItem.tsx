import { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, BookOpen, Brain, Sparkles, MessageSquare } from 'lucide-react';
import type { Lesson } from '@/types';

interface LessonItemProps {
  lesson: Lesson;
  moduleId: string;
  roadmapId: string;
  onToggleTopic: (moduleId: string, lessonId: string, topicId: string) => void;
  onStudyTopic: (topicId: string, topicTitle: string, tab?: string) => void;
  onQuizTopic: (topicId: string, topicTitle: string) => void;
  onFlashcardsTopic: (topicId: string, topicTitle: string) => void;
}

export function LessonItem({
  lesson,
  moduleId,
  roadmapId,
  onToggleTopic,
  onStudyTopic,
  onQuizTopic,
  onFlashcardsTopic,
}: LessonItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-b last:border-b-0">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center gap-3 px-4 py-3 pl-10 text-left hover:bg-accent transition-colors"
          >
            {lesson.completed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-muted-foreground/40 shrink-0" />
            )}
            <span className="flex-1 text-sm text-foreground/80">{lesson.title}</span>
            {lesson.description && (
              <span className="text-xs text-muted-foreground hidden sm:inline">{lesson.description}</span>
            )}
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            )}
          </button>

      {isExpanded && (
        <div className="pb-2">
          {lesson.topics.map(topic => (
                      <div
                        key={topic.id}
                        className="flex items-center gap-2 px-4 py-2 pl-14 group"
                      >
                        <button
                          onClick={() => onToggleTopic(moduleId, lesson.id, topic.id)}
                          className="shrink-0"
                        >
                          {topic.completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-muted-foreground/40" />
                          )}
                        </button>
                        <span className={`flex-1 text-xs ${topic.completed ? 'text-muted-foreground line-through' : 'text-foreground/70'}`}>
                          {topic.title}
                        </span>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onStudyTopic(topic.id, topic.title)}
                  className="p-1 rounded-md hover:bg-indigo-50 text-indigo-500"
                  title="Study"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                </button>
                <button
                                  onClick={() => onStudyTopic(topic.id, topic.title, 'quiz')}
                                  className="p-1 rounded-md hover:bg-amber-50 text-amber-500"
                                  title="Quiz"
                                >
                                  <Brain className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onStudyTopic(topic.id, topic.title, 'flashcards')}
                                  className="p-1 rounded-md hover:bg-emerald-50 text-emerald-500"
                                  title="Flashcards"
                                >
                                  <Sparkles className="w-3.5 h-3.5" />
                                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}