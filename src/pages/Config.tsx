import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { TopBar } from '@/components/layout/TopBar';
import { ProviderSetup } from '@/components/config/ProviderSetup';
import { MasterPassword } from '@/components/config/MasterPassword';
import { EncryptionStatus } from '@/components/config/EncryptionStatus';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import type { ThemeName } from '@/lib/theme';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Lock, Unlock, Trash2, Sun, Moon, Monitor, Palette } from 'lucide-react';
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

  const { brightness, setBrightness, themeName, setThemeName } = useTheme();

  const brightnessOptions = [
    { value: 'light' as const, label: 'Light', icon: Sun },
    { value: 'dark' as const, label: 'Dark', icon: Moon },
    { value: 'system' as const, label: 'System', icon: Monitor },
  ];

  const themePalettes: { value: ThemeName; label: string; colors: { primary: string; bg: string; darkBg: string } }[] = [
    { value: 'default', label: 'Default', colors: { primary: 'hsl(239 84% 67%)', bg: 'hsl(210 40% 98%)', darkBg: 'hsl(222 47% 11%)' } },
    { value: 'forest', label: 'Forest', colors: { primary: 'hsl(142 76% 36%)', bg: 'hsl(120 30% 98%)', darkBg: 'hsl(140 50% 8%)' } },
    { value: 'ocean', label: 'Ocean', colors: { primary: 'hsl(199 89% 48%)', bg: 'hsl(210 40% 98%)', darkBg: 'hsl(210 50% 10%)' } },
    { value: 'sunset', label: 'Sunset', colors: { primary: 'hsl(24 95% 53%)', bg: 'hsl(30 40% 98%)', darkBg: 'hsl(15 50% 10%)' } },
    { value: 'midnight', label: 'Midnight', colors: { primary: 'hsl(226 70% 55%)', bg: 'hsl(230 25% 97%)', darkBg: 'hsl(226 50% 8%)' } },
  ];

  return (
    <AppShell>
      <TopBar title="Settings" />

      <div className="px-4 py-6 space-y-6">
        {/* Brightness Toggle */}
        <div>
          <h2 className="text-sm font-medium text-foreground mb-3">Appearance</h2>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {brightnessOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setBrightness(value)}
                className={`
                  flex flex-col items-center gap-2 p-3 rounded-xl border transition-all
                  ${brightness === value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* Theme Palette Picker */}
          <h3 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            Color Theme
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {themePalettes.map(({ value, label, colors }) => (
              <button
                key={value}
                onClick={() => setThemeName(value)}
                className={`
                  flex flex-col items-center gap-2 p-2.5 rounded-xl border transition-all
                  ${themeName === value
                    ? 'border-primary ring-1 ring-primary'
                    : 'border-border hover:border-primary/50'
                  }
                `}
              >
                {/* Swatch preview with primary color */}
                <div
                  className="w-full h-6 rounded-lg"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary}88 100%)`,
                  }}
                />
                <span className={`text-[10px] font-medium leading-tight text-center ${
                  themeName === value ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {label}
                </span>
              </button>
            ))}
          </div>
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
