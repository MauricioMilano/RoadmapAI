import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { ProviderSetup } from '@/components/config/ProviderSetup';
import { MasterPassword } from '@/components/config/MasterPassword';
import { EncryptionStatus } from '@/components/config/EncryptionStatus';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Lock, Unlock, Trash2, ShieldAlert, Sun, Moon } from 'lucide-react';
import type { AIProvider } from '@/types';

export default function Config() {
  const {
    provider,
    hasPassword,
    isAuthenticated,
    isLoading,
    error,
    configureProvider,
    setMasterPassword,
    unlock,
    lock,
    clearAll,
  } = useAuth();

  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showUnlock, setShowUnlock] = useState(false);

  const handleSaveProvider = async (p: AIProvider) => {
    await configureProvider(p);
  };

  const handleSetPassword = async (password: string): Promise<boolean> => {
    await setMasterPassword(password);
    return true;
  };

  const handleUnlock = async (password: string): Promise<boolean> => {
    return unlock(password);
  };

  const handleChangePassword = async (password: string): Promise<boolean> => {
    await setMasterPassword(password);
    setShowChangePassword(false);
    return true;
  };

  if (!isAuthenticated && hasPassword) {
    return (
      <AppShell hideNav>
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="w-full max-w-sm">
            <MasterPassword
              mode="unlock"
              onSubmit={handleUnlock}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </AppShell>
    );
  }

  const { theme, toggleTheme } = useTheme();
  
    return (
      <AppShell>
        <TopBar title="Settings" />
  
        <div className="px-4 py-6 space-y-6">
          {/* Appearance */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                {theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-primary" />
                ) : (
                  <Sun className="w-4 h-4 text-primary" />
                )}
              </div>
              <div>
                <h2 className="text-sm font-medium text-foreground">Dark Mode</h2>
                <p className="text-xs text-muted-foreground">Switch between light and dark appearance</p>
              </div>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
  
          <div className="h-px bg-border" />
  
          {/* Encryption Status */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium text-foreground">Security</h2>
              <p className="text-xs text-muted-foreground">Your data protection status</p>
            </div>
            <EncryptionStatus hasPassword={hasPassword} isAuthenticated={isAuthenticated} />
          </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Provider Setup */}
        <ProviderSetup
          initialProvider={provider}
          onSave={handleSaveProvider}
          isLoading={isLoading}
        />

        {/* Master Password Section */}
        {!hasPassword ? (
          <MasterPassword
            mode="create"
            onSubmit={handleSetPassword}
            isLoading={isLoading}
            error={error}
          />
        ) : (
          <div className="space-y-3">
            {showChangePassword ? (
              <MasterPassword
                mode="change"
                onSubmit={handleChangePassword}
                isLoading={isLoading}
                error={error}
              />
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowChangePassword(true)}
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={lock}
                >
                  <Unlock className="w-4 h-4 mr-2" />
                  Lock App
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Danger Zone */}
                <div className="pt-4 border-t">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your roadmaps, chat history, and provider configuration.
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={clearAll} className="bg-destructive hover:bg-destructive/90">
                  Delete Everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </AppShell>
  );
}