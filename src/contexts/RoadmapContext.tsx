import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { Roadmap, Module, Lesson, Topic } from '@/types';
import { saveRoadmaps, loadRoadmaps } from '@/lib/storage';

interface RoadmapState {
  roadmaps: Roadmap[];
  currentRoadmap: Roadmap | null;
  isGenerating: boolean;
  error: string | null;
}

type RoadmapAction =
  | { type: 'SET_ROADMAPS'; payload: Roadmap[] }
  | { type: 'SET_CURRENT_ROADMAP'; payload: Roadmap | null }
  | { type: 'SET_GENERATING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_ROADMAP'; payload: Roadmap }
  | { type: 'UPDATE_ROADMAP'; payload: Roadmap }
  | { type: 'DELETE_ROADMAP'; payload: string }
  | { type: 'TOGGLE_TOPIC'; payload: { roadmapId: string; moduleId: string; lessonId: string; topicId: string } }
  | { type: 'UPDATE_TOPIC'; payload: { roadmapId: string; moduleId: string; lessonId: string; topicId: string; updates: Partial<Topic> } };

const initialState: RoadmapState = {
  roadmaps: [],
  currentRoadmap: null,
  isGenerating: false,
  error: null,
};

function recalculateCompletion(modules: Module[]): Module[] {
  return modules.map(mod => {
    const lessons = mod.lessons.map(lesson => {
      const topics = lesson.topics;
      const allTopicsCompleted = topics.length > 0 && topics.every(t => t.completed);
      return { ...lesson, completed: allTopicsCompleted };
    });
    const allLessonsCompleted = lessons.length > 0 && lessons.every(l => l.completed);
    return { ...mod, lessons, completed: allLessonsCompleted };
  });
}

function roadmapReducer(state: RoadmapState, action: RoadmapAction): RoadmapState {
  switch (action.type) {
    case 'SET_ROADMAPS':
      return { ...state, roadmaps: action.payload };
    case 'SET_CURRENT_ROADMAP':
      return { ...state, currentRoadmap: action.payload };
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'ADD_ROADMAP': {
      const roadmaps = [...state.roadmaps, action.payload];
      saveRoadmaps(roadmaps);
      return { ...state, roadmaps, currentRoadmap: action.payload };
    }
    case 'UPDATE_ROADMAP': {
      const roadmaps = state.roadmaps.map(r =>
        r.id === action.payload.id ? action.payload : r
      );
      saveRoadmaps(roadmaps);
      return {
        ...state,
        roadmaps,
        currentRoadmap: state.currentRoadmap?.id === action.payload.id
          ? action.payload
          : state.currentRoadmap,
      };
    }
    case 'DELETE_ROADMAP': {
      const roadmaps = state.roadmaps.filter(r => r.id !== action.payload);
      saveRoadmaps(roadmaps);
      return {
        ...state,
        roadmaps,
        currentRoadmap: state.currentRoadmap?.id === action.payload
          ? null
          : state.currentRoadmap,
      };
    }
    case 'TOGGLE_TOPIC': {
      const { roadmapId, moduleId, lessonId, topicId } = action.payload;
      const roadmaps = state.roadmaps.map(r => {
        if (r.id !== roadmapId) return r;
        const modules = r.modules.map(mod => {
          if (mod.id !== moduleId) return mod;
          const lessons = mod.lessons.map(lesson => {
            if (lesson.id !== lessonId) return lesson;
            const topics = lesson.topics.map(t =>
              t.id === topicId ? { ...t, completed: !t.completed } : t
            );
            return { ...lesson, topics };
          });
          return { ...mod, lessons };
        });
        const updated = { ...r, modules: recalculateCompletion(modules), updatedAt: Date.now() };
        return updated;
      });
      saveRoadmaps(roadmaps);
      return {
        ...state,
        roadmaps,
        currentRoadmap: state.currentRoadmap?.id === roadmapId
          ? roadmaps.find(r => r.id === roadmapId) || state.currentRoadmap
          : state.currentRoadmap,
      };
    }
    case 'UPDATE_TOPIC': {
      const { roadmapId, moduleId, lessonId, topicId, updates } = action.payload;
      const roadmaps = state.roadmaps.map(r => {
        if (r.id !== roadmapId) return r;
        const modules = r.modules.map(mod => {
          if (mod.id !== moduleId) return mod;
          const lessons = mod.lessons.map(lesson => {
            if (lesson.id !== lessonId) return lesson;
            const topics = lesson.topics.map(t =>
              t.id === topicId ? { ...t, ...updates } : t
            );
            return { ...lesson, topics };
          });
          return { ...mod, lessons };
        });
        return { ...r, modules, updatedAt: Date.now() };
      });
      saveRoadmaps(roadmaps);
      return {
        ...state,
        roadmaps,
        currentRoadmap: state.currentRoadmap?.id === roadmapId
          ? roadmaps.find(r => r.id === roadmapId) || state.currentRoadmap
          : state.currentRoadmap,
      };
    }
    default:
      return state;
  }
}

interface RoadmapContextType extends RoadmapState {
  generateRoadmap: (roadmap: Roadmap) => void;
  updateRoadmap: (roadmap: Roadmap) => void;
  deleteRoadmap: (id: string) => void;
  setCurrentRoadmap: (roadmap: Roadmap | null) => void;
  toggleTopic: (roadmapId: string, moduleId: string, lessonId: string, topicId: string) => void;
  updateTopic: (roadmapId: string, moduleId: string, lessonId: string, topicId: string, updates: Partial<Topic>) => void;
  setGenerating: (value: boolean) => void;
  setError: (error: string | null) => void;
}

const RoadmapContext = createContext<RoadmapContextType | null>(null);

export function RoadmapProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(roadmapReducer, {
    ...initialState,
    roadmaps: loadRoadmaps(),
  });

  const generateRoadmap = useCallback((roadmap: Roadmap) => {
    dispatch({ type: 'ADD_ROADMAP', payload: roadmap });
  }, []);

  const updateRoadmap = useCallback((roadmap: Roadmap) => {
    dispatch({ type: 'UPDATE_ROADMAP', payload: roadmap });
  }, []);

  const deleteRoadmap = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ROADMAP', payload: id });
  }, []);

  const setCurrentRoadmap = useCallback((roadmap: Roadmap | null) => {
    dispatch({ type: 'SET_CURRENT_ROADMAP', payload: roadmap });
  }, []);

  const toggleTopic = useCallback((roadmapId: string, moduleId: string, lessonId: string, topicId: string) => {
    dispatch({ type: 'TOGGLE_TOPIC', payload: { roadmapId, moduleId, lessonId, topicId } });
  }, []);

  const updateTopic = useCallback(
    (roadmapId: string, moduleId: string, lessonId: string, topicId: string, updates: Partial<Topic>) => {
      dispatch({ type: 'UPDATE_TOPIC', payload: { roadmapId, moduleId, lessonId, topicId, updates } });
    },
    []
  );

  const setGenerating = useCallback((value: boolean) => {
    dispatch({ type: 'SET_GENERATING', payload: value });
  }, []);

  const setError = useCallback((error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, []);

  return (
    <RoadmapContext.Provider
      value={{
        ...state,
        generateRoadmap,
        updateRoadmap,
        deleteRoadmap,
        setCurrentRoadmap,
        toggleTopic,
        updateTopic,
        setGenerating,
        setError,
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
}

export function useRoadmaps() {
  const context = useContext(RoadmapContext);
  if (!context) {
    throw new Error('useRoadmaps must be used within a RoadmapProvider');
  }
  return context;
}