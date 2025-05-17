
"use client";

import MemoryMatchGame from '@/components/games/MemoryMatchGame';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Puzzle } from 'lucide-react';
import Link from 'next/link';

export default function GamesPage() {
  return (
    <div className="container mx-auto py-8 space-y-6">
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

      <div className="flex items-center gap-3 mb-6">
        <Puzzle className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Recreation Zone</h1>
      </div>
      
      <Card className="shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        <CardHeader>
          <CardTitle className="text-xl">Memory Match Challenge</CardTitle>
          <CardDescription>Test your memory! Find all the matching pairs of icons.</CardDescription>
        </CardHeader>
        <CardContent>
          <MemoryMatchGame />
        </CardContent>
      </Card>
    </div>
  );
}
