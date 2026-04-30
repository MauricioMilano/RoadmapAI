import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { Home, Map, MessageSquare, Settings } from "lucide-react";

const menuItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/roadmaps', label: 'Roadmaps', icon: Map },
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/config', label: 'Settings', icon: Settings },
];

interface MainMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MainMenu({ open, onOpenChange }: MainMenuProps) {
  const location = useLocation();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="px-6 py-4 border-b">
                  <SheetTitle className="text-base font-semibold text-foreground">Navigation</SheetTitle>
                </SheetHeader>
        <nav className="flex flex-col py-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => onOpenChange(false)}
                className={`flex items-center gap-3 px-6 py-3 text-sm font-medium rounded-lg mx-2 transition-colors ${
                                  isActive
                                    ? 'text-primary bg-primary/10'
                                    : 'text-muted-foreground hover:bg-accent'
                                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}