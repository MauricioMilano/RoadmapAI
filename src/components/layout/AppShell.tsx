import { useState } from 'react';
import { BottomNav } from './BottomNav';
import { MainMenu } from './MainMenu';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
          {/* Desktop menu button */}
          <div className="hidden md:block fixed top-4 left-4 z-50">
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl bg-background/90 backdrop-blur shadow-sm border h-10 w-10"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="w-5 h-5 text-foreground/70" />
            </Button>
          </div>

      <MainMenu open={menuOpen} onOpenChange={setMenuOpen} />

      <div className="flex-1 w-full max-w-lg mx-auto md:max-w-none pb-20 md:pb-0 flex flex-col">
        {children}
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}