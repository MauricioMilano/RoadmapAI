import type { AIProvider } from '@/types';

interface AIResponse {
  content: string;
  error?: string;
}

export async function callAI(
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  provider: AIProvider,
  onChunk?: (chunk: string) => void,
  signal?: AbortSignal
): Promise<AIResponse> {
  const controller = new AbortController();
  
  // Support external abort signal
  if (signal) {
    signal.addEventListener('abort', () => controller.abort());
  }

  try {
    const url = `${provider.baseUrl.replace(/\/$/, '')}/chat/completions`;
    const body = {
      model: provider.model,
      messages,
      stream: !!onChunk,
      temperature: 0.7,
      max_tokens: 4096,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${provider.apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      return {
        content: '',
        error: `API Error (${response.status}): ${errorText}`,
      };
    }

    if (onChunk && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.startsWith('data: '));

        for (const line of lines) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content || '';
            if (content) {
              fullContent += content;
              onChunk(content);
            }
          } catch {
            // Skip malformed chunks
          }
        }
      }

      return { content: fullContent };
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    return { content };
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return { content: '', error: 'Generation cancelled' };
    }
    return {
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}