import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { useRoadmaps } from '@/contexts/RoadmapContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRoadmapGenerator } from '@/hooks/useRoadmapGenerator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Map, Plus, ArrowRight, Loader2, BookOpen, Brain, Sparkles, TrendingUp, Zap } from 'lucide-react';
import type { Roadmap } from '@/types';

export default function Index() {
  const navigate = useNavigate();
  const { roadmaps, isGenerating, error, setError } = useRoadmaps();
  const { isConfigured, hasPassword, isAuthenticated } = useAuth();
  const { generate } = useRoadmapGenerator();
  const [topic, setTopic] = useState('');

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) return;
    setError(null);
    const roadmap = await generate(topic);
    if (roadmap) {
      setTopic('');
      navigate(`/roadmap/${roadmap.id}`);
    }
  }, [topic, generate, navigate, setError]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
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

  const totalCompletedTopics = roadmaps.reduce(
    (sum, r) =>
      sum +
      r.modules.reduce(
        (s, m) => s + m.lessons.reduce((l, le) => l + le.topics.filter(t => t.completed).length, 0),
        0
      ),
    0
  );

  const totalTopics = roadmaps.reduce(
    (sum, r) =>
      sum +
      r.modules.reduce(
        (s, m) => s + m.lessons.reduce((l, le) => l + le.topics.length, 0),
        0
      ),
    0
  );

  const recentRoadmaps = roadmaps.slice(-3).reverse();

  return (
    <AppShell>
      <TopBar title="RoadmapAI" />

      <div className="px-4 py-6 space-y-6">
        {/* Hero / Generate Section */}
        <div className="bg-hero rounded-2xl p-5 text-primary-foreground">
          <h2 className="text-xl font-bold mb-1">What do you want to learn?</h2>
          <p className="text-sm text-primary-foreground/80 mb-4">
            Generate a personalized AI-powered learning roadmap
          </p>
          <div className="flex gap-2">
            <Input
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Machine Learning, React, Piano..."
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-primary-foreground/60 focus-visible:ring-white/30"
            />
            <Button
              onClick={handleGenerate}
              disabled={!topic.trim() || isGenerating}
              className="bg-white text-primary hover:bg-primary-foreground/90 rounded-xl px-4"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Zap className="w-4 h-4" />
              )}
            </Button>
          </div>
          {isGenerating && (
            <div className="mt-3 flex items-center gap-2 text-xs text-primary-foreground/80">
              <Loader2 className="w-3 h-3 animate-spin" />
              Generating your roadmap...
            </div>
          )}
          {error && (
            <p className="mt-2 text-xs text-destructive-foreground">{error}</p>
          )}
        </div>

        {/* Stats */}
        {roadmaps.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            <Card className="border">
                          <CardContent className="p-3 text-center">
                            <BookOpen className="w-4 h-4 text-primary mx-auto mb-1" />
                            <p className="text-lg font-bold text-foreground">{roadmaps.length}</p>
                            <p className="text-[10px] text-muted-foreground">Roadmaps</p>
                          </CardContent>
                        </Card>
                        <Card className="border">
                          <CardContent className="p-3 text-center">
                            <Brain className="w-4 h-4 text-warning mx-auto mb-1" />
                            <p className="text-lg font-bold text-foreground">{totalCompletedTopics}</p>
                            <p className="text-[10px] text-muted-foreground">Completed</p>
                          </CardContent>
                        </Card>
                        <Card className="border">
                          <CardContent className="p-3 text-center">
                            <TrendingUp className="w-4 h-4 text-success mx-auto mb-1" />
                            <p className="text-lg font-bold text-foreground">
                              {totalTopics > 0 ? Math.round((totalCompletedTopics / totalTopics) * 100) : 0}%
                            </p>
                            <p className="text-[10px] text-muted-foreground">Progress</p>
                          </CardContent>
                        </Card>
          </div>
        )}

        {/* Recent Roadmaps */}
        {recentRoadmaps.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Recent Roadmaps</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/roadmaps')}
                className="text-xs text-primary hover:text-primary/70"
              >
                View all
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <div className="space-y-2">
              {recentRoadmaps.map(roadmap => {
                const progress = getProgress(roadmap);
                return (
                  <button
                    key={roadmap.id}
                    onClick={() => {
                      navigate(`/roadmap/${roadmap.id}`);
                    }}
                    className="w-full bg-card rounded-xl border p-4 text-left hover:border-primary/30 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground truncate">
                                                  {roadmap.title}
                                                </h4>
                                                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                                                  {roadmap.description}
                                                </p>
                                                <div className="flex items-center gap-2 mt-2">
                                                  <Progress value={progress} className="h-1.5 flex-1 max-w-[100px]" />
                                                  <span className="text-[10px] font-medium text-muted-foreground">{progress}%</span>
                                                </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground/40 mt-1 shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {roadmaps.length === 0 && (
          <div className="text-center py-8">
            <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
              <Map className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
                          Start your learning journey
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-[260px] mx-auto">
              Type a topic above and let AI create a structured learning path for you
            </p>
          </div>
        )}

        {/* Config reminder */}
        {!isConfigured && (
          <div className="bg-status-warning/10 border border-status-warning/50 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-lg bg-status-warning/20">
                          <Zap className="w-4 h-4 text-status-warning" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-status-warning">Configure your AI provider</h4>
                          <p className="text-xs text-status-warning/80 mt-0.5">
                            Set up an OpenAI-compatible provider to generate roadmaps
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => navigate('/config')}
                            className="mt-2 border-status-warning text-status-warning hover:bg-status-warning/20 rounded-xl text-xs h-8"
                          >
                            Go to Settings
                          </Button>
                        </div>
                      </div>
                    </div>
        )}
      </div>
    </AppShell>
  );
}