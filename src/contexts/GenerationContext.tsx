import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { useAI } from '@/hooks/useAI';

export type GenerationType = 'summary' | 'quiz' | 'flashcards';

interface GenerationEntry {
  isLoading: boolean;
  result: any;
  error?: string;
}

interface GenerationState {
  [topicId: string]: {
    [type in GenerationType]?: GenerationEntry;
  };
}

type Action =
  | { type: 'START_GENERATION'; topicId: string; generationType: GenerationType }
  | { type: 'FINISH_GENERATION'; topicId: string; generationType: GenerationType; result: any }
  | { type: 'SET_ERROR'; topicId: string; generationType: GenerationType; error: string }
  | { type: 'CLEAR_GENERATION'; topicId: string; generationType: GenerationType };

function generationReducer(state: GenerationState, action: Action): GenerationState {
  switch (action.type) {
    case 'START_GENERATION': {
      const topicState = state[action.topicId] || {};
      return {
        ...state,
        [action.topicId]: {
          ...topicState,
          [action.generationType]: { isLoading: true, result: undefined, error: undefined },
        },
      };
    }
    case 'FINISH_GENERATION': {
      const topicState = state[action.topicId] || {};
      return {
        ...state,
        [action.topicId]: {
          ...topicState,
          [action.generationType]: { isLoading: false, result: action.result, error: undefined },
        },
      };
    }
    case 'SET_ERROR': {
      const topicState = state[action.topicId] || {};
      return {
        ...state,
        [action.topicId]: {
          ...topicState,
          [action.generationType]: { isLoading: false, result: undefined, error: action.error },
        },
      };
    }
    case 'CLEAR_GENERATION': {
      const topicState = state[action.topicId] || {};
      const { [action.generationType]: _, ...rest } = topicState;
      return { ...state, [action.topicId]: rest };
    }
    default:
      return state;
  }
}

function tryParseJSON(content: string): any {
  try {
    return JSON.parse(content);
  } catch {
    // try extracting JSON array from markdown
    const match = content.match(/\[[\s\S]*\]/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

interface GenerationContextType {
  getGeneration: (topicId: string, type: GenerationType) => GenerationEntry | undefined;
  startGeneration: (
    topicId: string,
    type: GenerationType,
    prompt: string,
    onComplete?: (result: any) => void
  ) => Promise<void>;
  clearGeneration: (topicId: string, type: GenerationType) => void;
}

const GenerationContext = createContext<GenerationContextType | null>(null);

export function GenerationProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(generationReducer, {});
  const { sendMessage } = useAI();

  const getGeneration = useCallback((topicId: string, type: GenerationType) => {
    return state[topicId]?.[type];
  }, [state]);

  const startGeneration = useCallback(
    async (topicId: string, type: GenerationType, prompt: string, onComplete?: (result: any) => void) => {
      dispatch({ type: 'START_GENERATION', topicId, generationType: type });

      const content = await sendMessage([{ role: 'user', content: prompt }]);

      if (content) {
        // For quiz and flashcards we expect JSON array, for summary plain text
        let result: any;
        if (type === 'summary') {
          result = content; // plain text
        } else {
          result = tryParseJSON(content);
          if (!result) {
            dispatch({
              type: 'SET_ERROR',
              topicId,
              generationType: type,
              error: 'Failed to parse AI response as JSON',
            });
            if (onComplete) onComplete(null);
            return;
          }
        }
        dispatch({ type: 'FINISH_GENERATION', topicId, generationType: type, result });
        if (onComplete) onComplete(result);
      } else {
        dispatch({ type: 'SET_ERROR', topicId, generationType: type, error: 'Generation failed' });
        if (onComplete) onComplete(null);
      }
    },
    [sendMessage]
  );

  const clearGeneration = useCallback((topicId: string, type: GenerationType) => {
    dispatch({ type: 'CLEAR_GENERATION', topicId, generationType: type });
  }, []);

  return (
    <GenerationContext.Provider value={{ getGeneration, startGeneration, clearGeneration }}>
      {children}
    </GenerationContext.Provider>
  );
}

export function useGeneration() {
  const context = useContext(GenerationContext);
  if (!context) {
    throw new Error('useGeneration must be used within a GenerationProvider');
  }
  return context;
}