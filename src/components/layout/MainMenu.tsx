import { Link, useLocation } from 'react-router-dom';
import { Home, Map, MessageSquare, Settings } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const menuItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/roadmaps', label: 'Roadmaps', icon: Map },
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/config', label: 'Settings', icon: Settings },
];

export function MainMenu() {
  const location = useLocation();

  return (
    <Sidebar collapsible='offcanvas'>
      <SidebarHeader className='p-4 border-b'>
        <h2 className='text-base font-semibold text-foreground px-2'>Navigation</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link to={item.path}>
                    <Icon className='w-4 h-4' />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}