import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface TopBarProps {
  title: string;
  showBack?: boolean;
  action?: React.ReactNode;
}

export function TopBar({ title, showBack, action }: TopBarProps) {
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();

  return (
    <header className={`
      sticky top-0 z-50 
      bg-background/80 backdrop-blur-lg border-b
      px-4 py-3
      flex items-center gap-3
    `}>
      <Button
        variant={showBack ? 'ghost' : 'outline'}
        size={showBack ? 'icon' : 'icon'}
        className={`${showBack ? '' : 'hidden md:flex'} rounded-xl shrink-0`}
        onClick={toggleSidebar}
      >
        <Menu className={`w-5 h-5 ${showBack ? 'md:hidden' : ''}`} />
      </Button>
      
      <div className={`flex items-center gap-3 flex-1 ${showBack ? 'md:pl-10' : 'md:pl-0'}`}>
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className={`p-1 -ml-1 rounded-lg hover:bg-accent transition-colors hidden md:block`}
          >
            <ArrowLeft className={`w-5 h-5 text-muted-foreground`} />
          </button>
        )}
        <h1 className={`text-lg font-semibold text-foreground truncate`}>
          {title}
        </h1>
      </div>
      
      {action && <div className={`flex items-center`}>{action}</div>}
    </header>
  );
}