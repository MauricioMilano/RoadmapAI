import { useCallback, useState, useRef } from 'react';
import { callAI } from '@/lib/ai';
import { useAuth } from '@/contexts/AuthContext';

export function useAI() {
  const { provider } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (
      messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
      onChunk?: (chunk: string) => void,
      signal?: AbortSignal
    ): Promise<string> => {
      if (!provider) {
        setError('No AI provider configured');
        return '';
      }

      setIsLoading(true);
      setError(null);

      // Create a controller for this request
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        // Combine control signals: if external signal aborts, ours also aborts
        if (signal) {
          signal.addEventListener('abort', () => controller.abort());
        }

        const result = await callAI(messages, provider, onChunk, controller.signal);
        if (result.error) {
          setError(result.error);
          return '';
        }
        return result.content;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        setError(message);
        return '';
      } finally {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    },
    [provider]
  );

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  }, []);

  return { sendMessage, isLoading, error, abort };
}