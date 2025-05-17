
"use client";

import SlidingPuzzleGame from '@/components/games/SlidingPuzzleGame';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shuffle } from 'lucide-react'; // Changed from Puzzle to Shuffle
import Link from 'next/link';

export default function SlidingPuzzlePage() {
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
            <BreadcrumbLink asChild>
              <Link href="/games">Games</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Sliding Puzzle</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        <CardHeader className="items-center text-center">
          <Shuffle className="h-12 w-12 text-primary mb-2" />
          <CardTitle className="text-2xl">Sliding Tile Puzzle</CardTitle>
          <CardDescription>Rearrange the tiles by sliding them into the empty spot to solve the puzzle!</CardDescription>
        </CardHeader>
        <CardContent>
          <SlidingPuzzleGame />
        </CardContent>
      </Card>
    </div>
  );
}
