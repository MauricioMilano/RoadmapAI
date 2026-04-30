import { useCallback } from 'react';
import { useAI } from './useAI';
import { useRoadmaps } from '@/contexts/RoadmapContext';
import { generateRoadmapPrompt } from '@/lib/prompts';
import type { Roadmap, Module, Lesson, Topic } from '@/types';

function generateId(): string {
  return crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function parseRoadmapResponse(content: string, topic: string): Roadmap | null {
  try {
    // Try direct JSON parse
    const data = JSON.parse(content);
    return buildRoadmap(data, topic);
  } catch {
    // Try to extract JSON from markdown
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const data = JSON.parse(jsonMatch[0]);
        return buildRoadmap(data, topic);
      } catch {
        return null;
      }
    }
    return null;
  }
}

function buildRoadmap(data: any, topic: string): Roadmap {
  const now = Date.now();
  const modules: Module[] = (data.modules || []).map((mod: any, mi: number) => ({
    id: generateId(),
    title: mod.title || `Module ${mi + 1}`,
    description: mod.description || '',
    order: mi,
    completed: false,
    lessons: (mod.lessons || []).map((lesson: any, li: number) => ({
      id: generateId(),
      title: lesson.title || `Lesson ${li + 1}`,
      description: lesson.description || '',
      order: li,
      completed: false,
      topics: (lesson.topics || []).map((topicItem: any, ti: number) => ({
        id: generateId(),
        title: topicItem.title || `Topic ${ti + 1}`,
        completed: false,
      })),
    })),
  }));

  return {
    id: generateId(),
    title: data.title || `Learning Roadmap: ${topic}`,
    description: data.description || `A comprehensive learning path for ${topic}`,
    createdAt: now,
    updatedAt: now,
    modules,
  };
}

export function useRoadmapGenerator() {
  const { sendMessage, isLoading, error } = useAI();
  const { generateRoadmap, setGenerating, setError } = useRoadmaps();

  const generate = useCallback(
    async (topic: string): Promise<Roadmap | null> => {
      if (!topic.trim()) return null;

      setGenerating(true);
      setError(null);

      try {
        const prompt = generateRoadmapPrompt(topic);
        const content = await sendMessage([
          { role: 'user', content: prompt },
        ]);

        if (!content) {
          setError('Failed to generate roadmap. Check your AI provider configuration.');
          return null;
        }

        const roadmap = parseRoadmapResponse(content, topic);
        if (!roadmap) {
          setError('Failed to parse the generated roadmap. The AI response was not in the expected format.');
          return null;
        }

        generateRoadmap(roadmap);
        return roadmap;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        return null;
      } finally {
        setGenerating(false);
      }
    },
    [sendMessage, generateRoadmap, setGenerating, setError]
  );

  return { generate, isLoading, error };
}