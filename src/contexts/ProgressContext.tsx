import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { QuizResult, StudySession } from '@/types';
import { saveQuizResults, loadQuizResults, saveStudySessions, loadStudySessions } from '@/lib/storage';

interface ProgressState {
  quizResults: QuizResult[];
  studySessions: StudySession[];
}

type ProgressAction =
  | { type: 'SET_QUIZ_RESULTS'; payload: QuizResult[] }
  | { type: 'ADD_QUIZ_RESULT'; payload: QuizResult }
  | { type: 'SET_STUDY_SESSIONS'; payload: StudySession[] }
  | { type: 'ADD_STUDY_SESSION'; payload: StudySession };

function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'SET_QUIZ_RESULTS':
      return { ...state, quizResults: action.payload };
    case 'ADD_QUIZ_RESULT': {
      const quizResults = [...state.quizResults, action.payload];
      saveQuizResults(quizResults);
      return { ...state, quizResults };
    }
    case 'SET_STUDY_SESSIONS':
      return { ...state, studySessions: action.payload };
    case 'ADD_STUDY_SESSION': {
      const studySessions = [...state.studySessions, action.payload];
      saveStudySessions(studySessions);
      return { ...state, studySessions };
    }
    default:
      return state;
  }
}

interface ProgressContextType extends ProgressState {
  addQuizResult: (result: QuizResult) => void;
  addStudySession: (session: StudySession) => void;
  getRoadmapProgress: (roadmapId: string) => { completed: number; total: number; percentage: number };
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, {
    quizResults: loadQuizResults(),
    studySessions: loadStudySessions(),
  });

  const addQuizResult = useCallback((result: QuizResult) => {
    dispatch({ type: 'ADD_QUIZ_RESULT', payload: result });
  }, []);

  const addStudySession = useCallback((session: StudySession) => {
    dispatch({ type: 'ADD_STUDY_SESSION', payload: session });
  }, []);

  const getRoadmapProgress = useCallback((roadmapId: string) => {
    const sessions = state.studySessions.filter(s => s.roadmapId === roadmapId);
    const completed = sessions.length;
    const total = Math.max(completed, 1);
    return { completed, total, percentage: Math.round((completed / total) * 100) };
  }, [state.studySessions]);

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        addQuizResult,
        addStudySession,
        getRoadmapProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}