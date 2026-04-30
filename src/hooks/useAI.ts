import { useCallback, useState } from 'react';
import { callAI } from '@/lib/ai';
import { useAuth } from '@/contexts/AuthContext';

export function useAI() {
  const { provider } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (
      messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
      onChunk?: (chunk: string) => void
    ): Promise<string> => {
      if (!provider) {
        setError('No AI provider configured');
        return '';
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await callAI(messages, provider, onChunk);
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
      }
    },
    [provider]
  );

  return { sendMessage, isLoading, error };
}