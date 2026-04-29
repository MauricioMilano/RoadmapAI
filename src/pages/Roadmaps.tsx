import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { useRoadmaps } from '@/contexts/RoadmapContext';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Map, Plus, Trash2, ChevronRight, Calendar } from 'lucide-react';
import type { Roadmap } from '@/types';

export default function Roadmaps() {
  const navigate = useNavigate();
  const { roadmaps, deleteRoadmap, setCurrentRoadmap } = useRoadmaps();

  const handleOpen = (roadmap: Roadmap) => {
    setCurrentRoadmap(roadmap);
    navigate(`/roadmap/${roadmap.id}`);
  };

  const getProgress = (roadmap: Roadmap) => {
    const totalTopics = roadmap.modules.reduce(
      (sum, m) => sum + m.lessons.reduce((s, l) => s + l.topics.length, 0),
      0
    );
    const completedTopics = roadmap.modules.reduce(
      (sum, m) => sum + m.lessons.reduce((s, l) => s + l.topics.filter(t => t.completed).length, 0),
      0
    );
    return totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  };

  return (
    <AppShell>
      <TopBar
        title="Roadmaps"
        action={
          <Button
            size="sm"
            onClick={() => navigate('/')}
            className="rounded-xl text-xs h-8"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            New
          </Button>
        }
      />

      <div className="px-4 py-6 space-y-3">
        {roadmaps.length === 0 ? (
          <div className="text-center py-16">
            <div className="p-4 rounded-full bg-indigo-50 w-fit mx-auto mb-4">
              <Map className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-1">No roadmaps yet</h2>
                        <p className="text-sm text-muted-foreground mb-4">
              Create your first learning roadmap to get started
            </p>
            <Button onClick={() => navigate('/')} className="rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Create Roadmap
            </Button>
          </div>
        ) : (
          roadmaps.map(roadmap => {
            const progress = getProgress(roadmap);
            return (
              <div
                              key={roadmap.id}
                              className="bg-card rounded-xl border overflow-hidden"
                            >
                              <button
                                onClick={() => handleOpen(roadmap)}
                                className="w-full text-left p-4 hover:bg-accent transition-colors"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-foreground text-sm leading-snug">
                                      {roadmap.title}
                                    </h3>
                                    {roadmap.description && (
                                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                        {roadmap.description}
                                      </p>
                                    )}
                                    <div className="flex items-center gap-3 mt-2">
                                      <Progress value={progress} className="h-1.5 flex-1 max-w-[120px]" />
                                      <span className="text-[10px] font-medium text-muted-foreground">
                                        {progress}%
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                                      <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(roadmap.createdAt).toLocaleDateString()}
                                      </span>
                                      <span>{roadmap.modules.length} modules</span>
                                    </div>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-muted-foreground/40 mt-1 shrink-0" />
                                </div>
                              </button>
                              <div className="px-4 py-2 border-t flex justify-end">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteRoadmap(roadmap.id);
                                  }}
                                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors p-1"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  Delete
                                </button>
                              </div>
                            </div>
            );
          })
        )}
      </div>
    </AppShell>
  );
}