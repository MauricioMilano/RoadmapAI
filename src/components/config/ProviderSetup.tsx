import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, EyeOff, Save } from 'lucide-react';
import type { AIProvider } from '@/types';

interface ProviderSetupProps {
  initialProvider?: AIProvider | null;
  onSave: (provider: AIProvider) => void;
  isLoading?: boolean;
}

export function ProviderSetup({ initialProvider, onSave, isLoading }: ProviderSetupProps) {
  const [name, setName] = useState(initialProvider?.name || '');
  const [baseUrl, setBaseUrl] = useState(initialProvider?.baseUrl || '');
  const [model, setModel] = useState(initialProvider?.model || '');
  const [apiKey, setApiKey] = useState(initialProvider?.apiKey || '');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !baseUrl || !model || !apiKey) return;

    onSave({
      id: initialProvider?.id || crypto.randomUUID?.() || `${Date.now()}`,
      name,
      baseUrl: baseUrl.replace(/\/+$/, ''),
      model,
      apiKey,
    });

    toast.success('Provider saved successfully');
  };

  const isValid = name && baseUrl && model && apiKey;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">AI Provider</CardTitle>
        <CardDescription>
          Configure your OpenAI-compatible provider
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="provider-name">Provider Name</Label>
            <Input
              id="provider-name"
              placeholder="e.g., OpenAI, Groq, Together"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="base-url">Base URL</Label>
            <Input
              id="base-url"
              placeholder="https://api.openai.com/v1"
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Input
              id="model"
              placeholder="e.g., gpt-4, claude-3-opus"
              value={model}
              onChange={e => setModel(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-key">API Key</Label>
            <div className="relative">
              <Input
                id="api-key"
                type={showKey ? 'text' : 'password'}
                placeholder="sk-..."
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                className="pr-10"
              />
              <button
                              type="button"
                              onClick={() => setShowKey(!showKey)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={!isValid || isLoading}>
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? 'Saving...' : 'Save Provider'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}