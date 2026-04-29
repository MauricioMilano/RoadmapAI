import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { KeyRound, Lock, ShieldAlert, Info } from 'lucide-react';

interface MasterPasswordProps {
  mode: 'create' | 'unlock' | 'change';
  onSubmit: (password: string) => Promise<boolean>;
  isLoading?: boolean;
  error?: string | null;
}

export function MasterPassword({ mode, onSubmit, isLoading, error }: MasterPasswordProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (mode === 'create' || mode === 'change') {
      if (password.length < 6) {
        setValidationError('Password must be at least 6 characters');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('Passwords do not match');
        return;
      }
    }

    if (!password) {
      setValidationError('Please enter a password');
      return;
    }

    await onSubmit(password);
  };

  const displayError = validationError || error;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
                      {mode === 'unlock' ? (
                        <Lock className="w-5 h-5 text-primary" />
                      ) : (
                        <KeyRound className="w-5 h-5 text-primary" />
                      )}
                    </div>
          <div>
            <CardTitle className="text-lg">
              {mode === 'create' ? 'Create Master Password' :
               mode === 'unlock' ? 'Unlock App' : 'Change Master Password'}
            </CardTitle>
            <CardDescription>
              {mode === 'create' ? 'This password encrypts your API credentials' :
               mode === 'unlock' ? 'Enter your master password to continue' :
               'Choose a new master password'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {mode === 'create' && (
          <Alert className="mb-4 bg-warning/10 border-warning/30">
                                <ShieldAlert className="w-4 h-4 text-warning" />
                                <AlertDescription className="text-warning/80 text-sm">
              This password cannot be recovered if lost. Your API credentials will be encrypted with it.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">
              {mode === 'unlock' ? 'Master Password' : 'New Master Password'}
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your master password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
          </div>

          {(mode === 'create' || mode === 'change') && (
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {displayError && (
            <Alert variant="destructive" className="py-2">
              <AlertDescription className="text-sm">{displayError}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Processing...' :
             mode === 'unlock' ? 'Unlock' : 'Set Password'}
          </Button>

          {mode === 'create' && (
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <Info className="w-3 h-3 mt-0.5 shrink-0" />
              <p>Your password is never stored. Only a cryptographic hash is saved to verify future logins.</p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}