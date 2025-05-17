
"use client";

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Puzzle, Keyboard, Brain, Shuffle } from 'lucide-react'; // Added Brain and Shuffle icons
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

interface GameInfo {
  href: string;
  title: string;
  description: string;
  icon: React.ElementType;
  iconColor?: string;
}

const games: GameInfo[] = [
  {
    href: '/games/memory-match',
    title: 'Memory Match Challenge',
    description: 'Test your memory! Find all the matching pairs of icons.',
    icon: Brain,
    iconColor: 'text-blue-500',
  },
  {
    href: '/games/typing-speed-test',
    title: 'Typing Speed Test',
    description: 'How fast can you type? Test your speed and accuracy.',
    icon: Keyboard,
    iconColor: 'text-green-500',
  },
  {
    href: '/games/sliding-puzzle',
    title: 'Sliding Tile Puzzle',
    description: 'Rearrange the tiles to solve the puzzle. A classic brain teaser!',
    icon: Shuffle, // Using Shuffle icon for puzzle
    iconColor: 'text-purple-500',
  },
];

export default function GamesHubPage() {
  return (
    <div className="container mx-auto py-8 space-y-8">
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
      <p className="text-lg text-muted-foreground">
        Take a break and challenge yourself with one of our fun games!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <Link href={game.href} key={game.title} legacyBehavior>
            <a className="block transform transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-1">
              <Card 
                className="shadow-lg hover:shadow-xl h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="flex-row items-center gap-4 pb-3">
                  <div className={`p-3 rounded-lg bg-muted ${game.iconColor || 'text-primary'}`}>
                    <game.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{game.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{game.description}</CardDescription>
                </CardContent>
              </Card>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
