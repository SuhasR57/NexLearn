
"use client";

import Link from 'next/link';
import type { Module } from '@/lib/types';
import { Lock, Unlock, CheckCircle2, PlayCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ModuleListItemProps {
  courseId: string;
  module: Module;
  isLocked: boolean;
  isCompleted: boolean;
}

export default function ModuleListItem({ courseId, module, isLocked, isCompleted }: ModuleListItemProps) {
  return (
    <Card className={`transition-all duration-300 ${isLocked ? 'opacity-60 bg-secondary' : 'hover:shadow-lg'}`}>
      <CardHeader className="flex flex-row items-start gap-4 p-4">
        <div className={`p-2 rounded-full ${isCompleted ? 'bg-accent' : isLocked ? 'bg-muted' : 'bg-primary/20'}`}>
          {isCompleted ? (
            <CheckCircle2 className="h-6 w-6 text-accent-foreground" />
          ) : isLocked ? (
            <Lock className="h-6 w-6 text-muted-foreground" />
          ) : (
            <Unlock className="h-6 w-6 text-primary" />
          )}
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg">{module.title}</CardTitle>
          <CardDescription className="text-sm mt-1 line-clamp-2">{module.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex justify-between items-center">
        <Badge variant={isLocked ? "outline" : "secondary"}>{module.estimatedTime}</Badge>
        {!isLocked ? (
          <Button asChild size="sm" variant={isCompleted ? "outline" : "default"}>
            <Link href={`/courses/${courseId}/module/${module.id}`}>
              {isCompleted ? 'Review' : 'Start Module'} <PlayCircle className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button size="sm" disabled>
            Locked
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
