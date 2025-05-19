
"use client";

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Flame, Settings2, LogOut, BookMarked, Sun, Moon, User, Notebook, Bot } from 'lucide-react'; // Added Bot
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import NotebookDialog from '@/components/notebook/NotebookDialog';
import ChatbotDialog from '@/components/chatbot/ChatbotDialog';


// Simple theme toggle for demo purposes
const useTheme = () => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') || 'light' : 'light';
    setTheme(storedTheme);
    if (typeof window !== 'undefined') {
        document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    }
  };
  return { theme, toggleTheme };
};


export default function AppHeader() {
  const { user, isLoading, resetProgress } = useCurrentUser();
  const { isMobile } = useSidebar();
  const { theme, toggleTheme } = useTheme();
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 shadow-sm">
        {isMobile && <SidebarTrigger />}
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <BookMarked className="h-6 w-6 text-primary" />
          <span className="font-bold">NexLearn</span>
        </Link>
        <div className="ml-auto flex items-center gap-1 md:gap-2">
          {isLoading ? (
            <Skeleton className="h-8 w-20 rounded-md hidden sm:block" />
          ) : user && (
            <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Flame className="h-5 w-5 text-orange-500" />
              <span>{user.streak} Day{user.streak !== 1 ? 's' : ''} Streak</span>
            </div>
          )}
          
          <Button variant="ghost" size="icon" onClick={() => setIsNotebookOpen(prev => !prev)} aria-label="Toggle notebook">
            <Notebook className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" onClick={() => setIsChatbotOpen(prev => !prev)} aria-label="Toggle AI Assistant">
            <Bot className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                {isLoading || !user ? (
                  <Skeleton className="h-8 w-8 rounded-full" />
                ): (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile person" />
                    <AvatarFallback>{user.name?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{isLoading || !user ? "Loading..." : user.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <Settings2 className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={resetProgress}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Reset Progress (Demo)</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <NotebookDialog isOpen={isNotebookOpen} onOpenChange={setIsNotebookOpen} />
      <ChatbotDialog isOpen={isChatbotOpen} onOpenChange={setIsChatbotOpen} />
    </>
  );
}
