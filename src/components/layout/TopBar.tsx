import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  title: string;
  showBack?: boolean;
  action?: React.ReactNode;
}

export function TopBar({ title, showBack, action }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
          <div className="flex items-center justify-between h-14 px-4 md:px-6 max-w-lg md:max-w-none mx-auto">
            <div className="flex items-center gap-3">
              {showBack && (
                <button
                  onClick={() => navigate(-1)}
                  className="p-1 -ml-1 rounded-lg hover:bg-accent transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </button>
              )}
              <h1 className="text-lg font-semibold text-foreground truncate">
                {title}
              </h1>
            </div>
            {action && <div className="flex items-center">{action}</div>}
          </div>
        </header>
  );
}