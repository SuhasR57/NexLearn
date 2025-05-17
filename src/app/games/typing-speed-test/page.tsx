
"use client";

import TypingSpeedTest from '@/components/games/TypingSpeedTest';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Keyboard } from 'lucide-react';
import Link from 'next/link';

export default function TypingSpeedTestPage() {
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
            <BreadcrumbPage>Typing Speed Test</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        <CardHeader className="items-center text-center">
          <Keyboard className="h-12 w-12 text-primary mb-2" />
          <CardTitle className="text-2xl">Typing Speed Test</CardTitle>
          <CardDescription>How fast can you type? Test your speed and accuracy.</CardDescription>
        </CardHeader>
        <CardContent>
          <TypingSpeedTest />
        </CardContent>
      </Card>
    </div>
  );
}
