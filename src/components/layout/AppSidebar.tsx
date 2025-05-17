
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSkeleton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { BookMarked, LayoutDashboard, BookOpenText, User, Settings2, LogOut, PanelLeftClose, PanelLeftOpen, Puzzle } from 'lucide-react'; // Added Puzzle
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/courses', label: 'Courses', icon: BookOpenText },
  { href: '/games', label: 'Games', icon: Puzzle }, // New Games Link
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings2 },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { toggleSidebar, state, isMobile, setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={handleLinkClick}>
            <BookMarked className="h-7 w-7 text-primary" />
            <span 
              className={cn(
                "font-semibold text-lg text-sidebar-foreground whitespace-nowrap transition-opacity duration-200",
                state === 'collapsed' && !isMobile ? "opacity-0 w-0" : "opacity-100"
              )}
            >
              NexLearn
            </span>
          </Link>
          {!isMobile && (
             <Button variant="ghost" size="icon" onClick={toggleSidebar} className="text-sidebar-foreground hover:bg-sidebar-accent">
              {state === 'expanded' ? <PanelLeftClose /> : <PanelLeftOpen />}
            </Button>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))}
                  tooltip={{ children: item.label, className: "bg-background text-foreground border" }}
                  onClick={handleLinkClick}
                  className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
                >
                  <a>
                    <item.icon className="h-5 w-5" />
                    <span 
                      className={cn(
                        "whitespace-nowrap transition-opacity duration-200",
                         state === 'collapsed' && !isMobile ? "opacity-0 w-0" : "opacity-100"
                      )}
                    >
                      {item.label}
                    </span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenuButton asChild className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <Link href="#">
            <LogOut className="h-5 w-5" />
             <span 
              className={cn(
                "whitespace-nowrap transition-opacity duration-200",
                 state === 'collapsed' && !isMobile ? "opacity-0 w-0" : "opacity-100"
              )}
            >
              Sign Out
            </span>
          </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
