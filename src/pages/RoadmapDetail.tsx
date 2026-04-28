import { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { RoadmapTimeline } from '@/components/roadmap/RoadmapTimeline';
import { TopicDetail } from '@/components/roadmap/TopicDetail';
import { QuizCard } from '@/components/quiz/QuizCard';
import { FlashcardDeck } from '@/components/flashcards/FlashcardDeck';
import { useRoadmaps } from '@/contexts/RoadmapContext';
import { useChat } from '@/contexts/ChatContext';
import { useProgress } from '@/contexts/ProgressContext';
import { useAI } from '@/hooks/useAI';
import { generateQuizPrompt, generateFlashcardsPrompt } from '@/lib/prompts';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, MessageSquare, Brain, Sparkles, Loader2 } from 'lucide-react';
import type { Topic, Quiz, Flashcard, QuizResult } from '@/types';

export default function RoadmapDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { roadmaps, currentRoadmap, setCurrentRoadmap, toggleTopic, updateTopic } = useRoadmaps();
  const { setContext } = useChat();
  const { addQuizResult } = useProgress();
  const { sendMessage, isLoading: isAILoading } = useAI();

  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showTopicDetail, setShowTopicDetail] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[] | null>(null);
  const [quizTopicId, setQuizTopicId] = useState<string | null>(null);
  const [flashcards, setFlashcards] = useState<Flashcard[] | null>(null);
  const [flashcardTopicId, setFlashcardTopicId] = useState<string | null>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = useState(false);

  const roadmap = currentRoadmap?.id === id ? currentRoadmap : roadmaps.find(r => r.id === id);

  useEffect(() => {
    if (roadmap && !currentRoadmap) {
      setCurrentRoadmap(roadmap);
    }
  }, [roadmap, currentRoadmap, setCurrentRoadmap]);

  const handleToggleTopic = useCallback(
    (moduleId: string, lessonId: string, topicId: string) => {
      if (!id) return;
      toggleTopic(id, moduleId, lessonId, topicId);
    },
    [id, toggleTopic]
  );

  const handleStudyTopic = useCallback((topicId: string, topicTitle: string) => {
    const topic = findTopic(topicId);
    if (topic) {
      setSelectedTopic(topic);
      setShowTopicDetail(true);
    }
  }, [roadmap]);

  // Quiz handler com customPrompt
  const handleQuizTopic = useCallback(async (topicId: string, topicTitle: string, customPrompt?: string) => {
    setIsGeneratingQuiz(true);
    const basePrompt = generateQuizPrompt(topicTitle);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    const content = await sendMessage([{ role: 'user', content: finalPrompt }]);

    if (content) {
      try {
        const questions = JSON.parse(content);
        setQuizQuestions(questions);
        setQuizTopicId(topicId);
      } catch {
        const match = content.match(/\[[\s\S]*\]/);
        if (match) {
          try {
            setQuizQuestions(JSON.parse(match[0]));
            setQuizTopicId(topicId);
          } catch {}
        }
      }
    }
    setIsGeneratingQuiz(false);
  }, [sendMessage]);

  // Flashcards handler com customPrompt
  const handleFlashcardsTopic = useCallback(async (topicId: string, topicTitle: string, customPrompt?: string) => {
    setIsGeneratingFlashcards(true);
    const basePrompt = generateFlashcardsPrompt(topicTitle);
    const finalPrompt = customPrompt
      ? `${basePrompt}\n\nInstruções adicionais do usuário: ${customPrompt}`
      : basePrompt;
    const content = await sendMessage([{ role: 'user', content: finalPrompt }]);

    if (content) {
      try {
        const cards = JSON.parse(content);
        const mapped: Flashcard[] = cards.map((c: any, i: number) => ({
          id: `${topicId}-fc-${i}`,
          front: c.front,
          back: c.back,
          topicId,
          reviewed: false,
          confidence: 3 as 1 | 2 | 3 | 4 | 5,
        }));
        setFlashcards(mapped);
        setFlashcardTopicId(topicId);
      } catch {
        const match = content.match(/\[[\s\S]*\]/);
        if (match) {
          try {
            const cards = JSON.parse(match[0]);
            const mapped: Flashcard[] = cards.map((c: any, i: number) => ({
              id: `${topicId}-fc-${i}`,
              front: c.front,
              back: c.back,
              topicId,
              reviewed: false,
              confidence: 3 as 1 | 2 | 3 | 4 | 5,
            }));
            setFlashcards(mapped);
            setFlashcardTopicId(topicId);
          } catch {}
        }
      }
    }
    setIsGeneratingFlashcards(false);
  }, [sendMessage]);

  const handleAskQuestion = useCallback((topicId: string, topicTitle: string) => {
    setContext({ topicId });
    navigate('/chat');
  }, [navigate, setContext]);

  const handleQuizComplete = useCallback(
    (result: QuizResult) => {
      addQuizResult(result);
      setQuizQuestions(null);
      setQuizTopicId(null);
    },
    [addQuizResult]
  );

  const handleUpdateFlashcard = useCallback(
    (flashcardId: string, confidence: 1 | 2 | 3 | 4 | 5) => {
      setFlashcards(prev =>
        prev?.map(fc =>
          fc.id === flashcardId ? { ...fc, reviewed: true, confidence } : fc
        ) || null
      );
    },
    []
  );

  function findTopic(topicId: string): Topic | null {
    if (!roadmap) return null;
    for (const mod of roadmap.modules) {
      for (const lesson of mod.lessons) {
        const topic = lesson.topics.find(t => t.id === topicId);
        if (topic) return topic;
      }
    }
    return null;
  }

  const getOverallProgress = () => {
    if (!roadmap) return 0;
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

  if (!roadmap) {
    return (
      <AppShell>
        <TopBar title="Roadmap" showBack />
        <div className="text-center py-16 px-4">
          <p className="text-slate-500">Roadmap not found</p>
          <Button onClick={() => navigate('/roadmaps')} variant="outline" className="mt-4 rounded-xl">
            Back to Roadmaps
          </Button>
        </div>
      </AppShell>
    );
  }

  const progress = getOverallProgress();

  return (
    <AppShell>
      <TopBar
        title={roadmap.title}
        showBack
      />

      {/* Progress Header */}
      <div className="px-4 py-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-medium text-slate-700">Overall Progress</h2>
            <span className="text-lg font-bold text-indigo-600">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-slate-400 mt-2">
            {roadmap.modules.length} modules · {roadmap.modules.reduce((s, m) => s + m.lessons.length, 0)} lessons
          </p>
        </div>
      </div>

      {/* Timeline */}
      <RoadmapTimeline
        roadmap={roadmap}
        onToggleTopic={handleToggleTopic}
        onStudyTopic={handleStudyTopic}
        onQuizTopic={handleQuizTopic}
        onFlashcardsTopic={handleFlashcardsTopic}
      />

      <div className="h-8" />

      {/* Topic Detail Sheet */}
      <TopicDetail
        topic={selectedTopic}
        open={showTopicDetail}
        onOpenChange={setShowTopicDetail}
        onStartQuiz={(topicId, topicTitle, customPrompt) => {
          setShowTopicDetail(false);
          handleQuizTopic(topicId, topicTitle, customPrompt);
        }}
        onStartFlashcards={(topicId, topicTitle, customPrompt) => {
          setShowTopicDetail(false);
          handleFlashcardsTopic(topicId, topicTitle, customPrompt);
        }}
        onAskQuestion={(topicId, topicTitle) => {
          setShowTopicDetail(false);
          handleAskQuestion(topicId, topicTitle);
        }}
      />

      {/* Quiz Modal */}
      {quizQuestions && quizTopicId && (
        <QuizCard
          questions={quizQuestions}
          topicId={quizTopicId}
          onComplete={handleQuizComplete}
          onClose={() => {
            setQuizQuestions(null);
            setQuizTopicId(null);
          }}
        />
      )}

      {/* Loading Quiz */}
      {isGeneratingQuiz && (
        <div className="fixed inset-0 z-50 bg-white/80 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-600">Generating quiz...</p>
          </div>
        </div>
      )}

      {/* Flashcards Modal */}
      {flashcards && flashcardTopicId && (
        <FlashcardDeck
          flashcards={flashcards}
          onClose={() => {
            setFlashcards(null);
            setFlashcardTopicId(null);
          }}
          onUpdateFlashcard={handleUpdateFlashcard}
        />
      )}

      {/* Loading Flashcards */}
      {isGeneratingFlashcards && (
        <div className="fixed inset-0 z-50 bg-white/80 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-600">Generating flashcards...</p>
          </div>
        </div>
      )}
    </AppShell>
  );
}