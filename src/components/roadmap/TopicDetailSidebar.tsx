import { type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface TopicDetailSidebarProps {
  topicTitle: string;
  topicContent?: string;
  children: ReactNode;
  onClose: () => void;
  isOpen: boolean;
}

export function TopicDetailSidebar({
  topicTitle,
  topicContent,
  children,
  onClose,
  isOpen,
}: TopicDetailSidebarProps) {
  return (
    <aside
          className={`
            hidden md:flex flex-col
            w-[40%] min-w-[380px] max-w-[520px]
            border-l bg-card
            h-[calc(100vh-4rem)] sticky top-16
            transition-all duration-300 ease-in-out
            ${isOpen
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-4 pointer-events-none absolute right-0'
            }
          `}
        >
          {/* Header */}
          <div className="shrink-0 px-5 pt-5 pb-3 border-b">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-semibold text-foreground leading-snug">
                  {topicTitle}
                </h2>
                {topicContent && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {topicContent}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent shrink-0"
                onClick={onClose}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {children}
      </div>
    </aside>
  );
}