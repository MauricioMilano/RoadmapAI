import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto pb-20">
        {children}
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}