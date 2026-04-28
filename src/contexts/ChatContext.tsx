import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { ChatMessage } from '@/types';
import { saveChatMessages, loadChatMessages } from '@/lib/storage';

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  context: { roadmapId?: string; topicId?: string } | null;
}

type ChatAction =
  | { type: 'SET_MESSAGES'; payload: ChatMessage[] }
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'UPDATE_LAST_ASSISTANT'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_CONTEXT'; payload: { roadmapId?: string; topicId?: string } | null }
  | { type: 'CLEAR_CHAT' };

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'UPDATE_LAST_ASSISTANT': {
      const messages = [...state.messages];
      const lastIndex = messages.length - 1;
      if (lastIndex >= 0 && messages[lastIndex].role === 'assistant') {
        messages[lastIndex] = { ...messages[lastIndex], content: action.payload };
      }
      return { ...state, messages };
    }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_CONTEXT':
      return { ...state, context: action.payload };
    case 'CLEAR_CHAT':
      return { ...state, messages: [], context: null };
    default:
      return state;
  }
}

interface ChatContextType extends ChatState {
  sendMessage: (message: ChatMessage) => void;
  updateLastAssistant: (content: string) => void;
  setLoading: (value: boolean) => void;
  setContext: (context: { roadmapId?: string; topicId?: string } | null) => void;
  clearChat: () => void;
}

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, {
    messages: loadChatMessages(),
    isLoading: false,
    context: null,
  });

  const sendMessage = useCallback((message: ChatMessage) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message });
    const newMessages = [...state.messages, message];
    saveChatMessages(newMessages);
  }, [state.messages]);

  const updateLastAssistant = useCallback((content: string) => {
    dispatch({ type: 'UPDATE_LAST_ASSISTANT', payload: content });
  }, []);

  const setLoading = useCallback((value: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: value });
  }, []);

  const setContext = useCallback((context: { roadmapId?: string; topicId?: string } | null) => {
    dispatch({ type: 'SET_CONTEXT', payload: context });
  }, []);

  const clearChat = useCallback(() => {
    dispatch({ type: 'CLEAR_CHAT' });
    saveChatMessages([]);
  }, []);

  return (
    <ChatContext.Provider
      value={{
        ...state,
        sendMessage,
        updateLastAssistant,
        setLoading,
        setContext,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}