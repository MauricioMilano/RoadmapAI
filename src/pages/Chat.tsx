import { useState, useCallback, useRef } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { useChat } from '@/contexts/ChatContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAI } from '@/hooks/useAI';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export default function Chat() {
  const { messages, sendMessage, updateLastAssistant, setLoading, clearChat, isLoading } = useChat();
  const { provider } = useAuth();
  const { sendMessage: sendAIMessage } = useAI();
  const [streamingContent, setStreamingContent] = useState<string | null>(null);
  const streamRef = useRef('');

  const handleSend = useCallback(
    async (content: string) => {
      if (!provider) return;

      const userMessage = {
        id: crypto.randomUUID?.() || `${Date.now()}`,
        role: 'user' as const,
        content,
        timestamp: Date.now(),
      };
      sendMessage(userMessage);
      setLoading(true);
      setStreamingContent('');
      streamRef.current = '';

      const systemMessage = {
        role: 'system' as const,
        content: 'You are a helpful AI tutor. Answer questions clearly and encourage learning.',
      };

      const history = [...messages, userMessage].map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }));

      await sendAIMessage([systemMessage, ...history], (chunk) => {
        streamRef.current += chunk;
        setStreamingContent(streamRef.current);
      });

      if (streamRef.current) {
        const assistantMessage = {
          id: crypto.randomUUID?.() || `${Date.now()}`,
          role: 'assistant' as const,
          content: streamRef.current,
          timestamp: Date.now(),
        };
        sendMessage(assistantMessage);
      }

      setStreamingContent(null);
      setLoading(false);
    },
    [provider, messages, sendMessage, sendAIMessage, setLoading]
  );

  return (
    <AppShell>
      <TopBar
        title="Chat"
        action={
          messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearChat}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )
        }
      />
      <div className="h-[calc(100vh-8rem)]">
        <ChatWindow
          messages={messages}
          onSend={handleSend}
          isLoading={isLoading}
          streamingContent={streamingContent || undefined}
        />
      </div>
    </AppShell>
  );
}