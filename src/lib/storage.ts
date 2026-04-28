import type { AIProvider, Roadmap, ChatMessage, QuizResult, StudySession } from '@/types';

const KEYS = {
  PROVIDER: 'roadmapai_provider',
  PASSWORD_HASH: 'roadmapai_password_hash',
  ROADMAPS: 'roadmapai_roadmaps',
  CHAT_MESSAGES: 'roadmapai_chat_messages',
  QUIZ_RESULTS: 'roadmapai_quiz_results',
  STUDY_SESSIONS: 'roadmapai_study_sessions',
  ENCRYPTED_PROVIDER: 'roadmapai_encrypted_provider',
} as const;

function getItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    return JSON.parse(item) as T;
  } catch {
    return null;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

function removeItem(key: string): void {
  localStorage.removeItem(key);
}

// Password hash
export function savePasswordHash(hash: string): void {
  setItem(KEYS.PASSWORD_HASH, hash);
}

export function loadPasswordHash(): string | null {
  return getItem<string>(KEYS.PASSWORD_HASH);
}

// Encrypted provider
export function saveEncryptedProvider(encrypted: string): void {
  setItem(KEYS.ENCRYPTED_PROVIDER, encrypted);
}

export function loadEncryptedProvider(): string | null {
  return getItem<string>(KEYS.ENCRYPTED_PROVIDER);
}

// Provider (plaintext - only used in memory)
export function saveProvider(provider: AIProvider): void {
  setItem(KEYS.PROVIDER, provider);
}

export function loadProvider(): AIProvider | null {
  return getItem<AIProvider>(KEYS.PROVIDER);
}

// Roadmaps
export function saveRoadmaps(roadmaps: Roadmap[]): void {
  setItem(KEYS.ROADMAPS, roadmaps);
}

export function loadRoadmaps(): Roadmap[] {
  return getItem<Roadmap[]>(KEYS.ROADMAPS) || [];
}

// Chat messages
export function saveChatMessages(messages: ChatMessage[]): void {
  setItem(KEYS.CHAT_MESSAGES, messages);
}

export function loadChatMessages(): ChatMessage[] {
  return getItem<ChatMessage[]>(KEYS.CHAT_MESSAGES) || [];
}

// Quiz results
export function saveQuizResults(results: QuizResult[]): void {
  setItem(KEYS.QUIZ_RESULTS, results);
}

export function loadQuizResults(): QuizResult[] {
  return getItem<QuizResult[]>(KEYS.QUIZ_RESULTS) || [];
}

// Study sessions
export function saveStudySessions(sessions: StudySession[]): void {
  setItem(KEYS.STUDY_SESSIONS, sessions);
}

export function loadStudySessions(): StudySession[] {
  return getItem<StudySession[]>(KEYS.STUDY_SESSIONS) || [];
}

// Clear all
export function clearAllData(): void {
  Object.values(KEYS).forEach(key => removeItem(key));
}