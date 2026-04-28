import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav }: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 w-full max-w-lg mx-auto md:max-w-none pb-20 md:pb-0 flex flex-col">
        {children}
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}