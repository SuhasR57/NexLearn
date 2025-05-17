
"use client";

import MemoryMatchGame from '@/components/games/MemoryMatchGame';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain } from 'lucide-react';
import Link from 'next/link';

export default function MemoryMatchPage() {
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
            <BreadcrumbPage>Memory Match</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        <CardHeader className="items-center text-center">
          <Brain className="h-12 w-12 text-primary mb-2" />
          <CardTitle className="text-2xl">Memory Match Challenge</CardTitle>
          <CardDescription>Test your memory! Find all the matching pairs of icons.</CardDescription>
        </CardHeader>
        <CardContent>
          <MemoryMatchGame />
        </CardContent>
      </Card>
    </div>
  );
}
