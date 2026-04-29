import { SidebarProvider } from '@/components/ui/sidebar';
import { BottomNav } from './BottomNav';
import { MainMenu } from './MainMenu';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  return (
    <SidebarProvider defaultOpen={false}>
      <div className="app-shell">
        <MainMenu />
        <div className="app-content">
          {children}
        </div>
        {!hideNav && <BottomNav />}
      </div>
    </SidebarProvider>
  );
}