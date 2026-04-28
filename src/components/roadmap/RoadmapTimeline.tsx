import { ModuleCard } from './ModuleCard';
import type { Roadmap } from '@/types';

interface RoadmapTimelineProps {
  roadmap: Roadmap;
  onToggleTopic: (moduleId: string, lessonId: string, topicId: string) => void;
  onStudyTopic: (topicId: string, topicTitle: string, tab?: string) => void;
  onQuizTopic: (topicId: string, topicTitle: string) => void;
  onFlashcardsTopic: (topicId: string, topicTitle: string) => void;
}

export function RoadmapTimeline({
  roadmap,
  onToggleTopic,
  onStudyTopic,
  onQuizTopic,
  onFlashcardsTopic,
}: RoadmapTimelineProps) {
  return (
    <div className="space-y-3 px-4">
      {roadmap.modules.map((mod, index) => (
        <div key={mod.id} className="relative">
          {index < roadmap.modules.length - 1 && (
            <div className="absolute left-[23px] top-12 bottom-0 w-0.5 bg-slate-200" />
          )}
          <ModuleCard
            module={mod}
            roadmapId={roadmap.id}
            onToggleTopic={onToggleTopic}
            onStudyTopic={onStudyTopic}
            onQuizTopic={onQuizTopic}
            onFlashcardsTopic={onFlashcardsTopic}
          />
        </div>
      ))}
    </div>
  );
}