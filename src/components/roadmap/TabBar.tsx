import { type LucideIcon } from 'lucide-react';

export interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string; // tailwind text color class e.g. 'text-indigo-500'
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
  return (
    <div className="flex overflow-x-auto gap-0.5 px-1 pb-0 scrollbar-none">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium
              rounded-t-lg whitespace-nowrap shrink-0 transition-all duration-200
              ${isActive
                              ? `${tab.color} bg-card`
                              : 'text-muted-foreground hover:text-foreground/70 hover:bg-accent'
              }
            `}
          >
            <tab.icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{tab.label}</span>
            {isActive && (
              <span
                className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full ${tab.color.replace('text-', 'bg-')}`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}