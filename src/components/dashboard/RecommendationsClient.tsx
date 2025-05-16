
"use client";

import type { RecommendNextModuleOutput } from '@/ai/flows/recommend-next-module';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from '@/components/ui/skeleton';
import { getModuleById, getCourses } from '@/lib/data'; // Assuming these can be called client-side for details
import type { Module } from '@/lib/types';
import { useEffect, useState } from 'react';

interface RecommendationsClientProps {
  initialRecommendation: RecommendNextModuleOutput | null;
  error?: string | null;
}

export default function RecommendationsClient({ initialRecommendation, error }: RecommendationsClientProps) {
  const [recommendedModuleDetails, setRecommendedModuleDetails] = useState<Module | null | undefined>(null);
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    if (initialRecommendation?.moduleId) {
      const courses = getCourses(); // In a real app, this might be an API call or context
      let foundModule: Module | undefined;
      let foundCourseId: string | undefined;

      for (const course of courses) {
        foundModule = course.modules.find(m => m.id === initialRecommendation.moduleId);
        if (foundModule) {
          foundCourseId = course.id;
          break;
        }
      }
      setRecommendedModuleDetails(foundModule);
      setCourseId(foundCourseId || null);
    }
  }, [initialRecommendation]);
  
  if (error) {
    return (
      <Alert variant="destructive" className="animate-in fade-in duration-300">
        <Lightbulb className="h-4 w-4" />
        <AlertTitle>Recommendation Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!initialRecommendation || !recommendedModuleDetails) {
    return (
      <Card className="shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:scale-103 animate-in fade-in duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-yellow-500" />
            Next Steps
          </CardTitle>
          <CardDescription>Let's find what to learn next!</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-full mb-1" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
        <CardFooter>
           <Skeleton className="h-10 w-32" />
        </CardFooter>
      </Card>
    );
  }
  
  return (
    <Card className="shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:scale-103 bg-gradient-to-br from-primary/10 to-background animate-in fade-in slide-in-from-right-4 duration-500 ease-out">
      <CardHeader>
        <CardTitle className="flex items-center text-xl font-semibold gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          Recommended For You
        </CardTitle>
        <CardDescription>Based on your progress, we think you'll like this:</CardDescription>
      </CardHeader>
      <CardContent>
        <h3 className="text-lg font-medium text-primary">{recommendedModuleDetails.title}</h3>
        <p className="text-sm text-muted-foreground mt-1 mb-2">{initialRecommendation.reason}</p>
        <p className="text-xs text-muted-foreground">Estimated time: {recommendedModuleDetails.estimatedTime}</p>
      </CardContent>
      <CardFooter>
        {courseId && (
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href={`/courses/${courseId}/module/${initialRecommendation.moduleId}`}>
              Start Module <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

