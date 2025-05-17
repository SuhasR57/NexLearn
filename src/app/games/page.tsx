
"use client";

import MemoryMatchGame from '@/components/games/MemoryMatchGame';
import TypingSpeedTest from '@/components/games/TypingSpeedTest'; // Import the new game
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Puzzle, Keyboard } from 'lucide-react'; // Added Keyboard icon
import Link from 'next/link';

export default function GamesPage() {
  return (
    <div className="container mx-auto py-8 space-y-8"> {/* Increased space-y */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Games</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-3">
        <Puzzle className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Recreation Zone</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"> {/* Grid for multiple games */}
        <Card className="shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
          <CardHeader>
            <CardTitle className="text-xl">Memory Match Challenge</CardTitle>
            <CardDescription>Test your memory! Find all the matching pairs of icons.</CardDescription>
          </CardHeader>
          <CardContent>
            <MemoryMatchGame />
          </CardContent>
        </Card>

        <Card className="shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out" style={{animationDelay: '100ms'}}>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
                <Keyboard className="h-5 w-5 text-primary" />
                Typing Speed Test
            </CardTitle>
            <CardDescription>How fast can you type? Test your speed and accuracy.</CardDescription>
          </CardHeader>
          <CardContent>
            <TypingSpeedTest />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
