export interface AIProvider {
  id: string;
  name: string;
  baseUrl: string;
  model: string;
  apiKey: string; // encrypted
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  createdAt: number;
  updatedAt: number;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  completed: boolean;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  order: number;
  completed: boolean;
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  content?: string;
  completed: boolean;
  summary?: string;
  flashcards?: Flashcard[];
  quizzes?: Quiz[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  context?: { roadmapId?: string; topicId?: string };
}

export interface Quiz {
  id: string;
  topicId: string;
  questions: Question[];
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: string;
  userAnswer?: string;
  feedback?: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  topicId: string;
  reviewed: boolean;
  confidence: 1 | 2 | 3 | 4 | 5;
}

export interface QuizResult {
  id: string;
  quizId: string;
  topicId: string;
  answers: { questionId: string; answer: string; correct: boolean }[];
  score: number;
  total: number;
  timestamp: number;
}

export interface StudySession {
  id: string;
  roadmapId: string;
  topicId?: string;
  duration: number;
  timestamp: number;
}