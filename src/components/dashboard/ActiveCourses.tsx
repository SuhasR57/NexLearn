
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, BookOpenText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { getCourses, getModuleById } from "@/lib/data"; // Assuming client-side access for demo
import type { Course, Module } from "@/lib/types";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface EnrichedCourse extends Course {
  progress: number;
  lastAccessedModule?: Module;
  lastAccessedModuleCourseId?: string;
}

export default function ActiveCourses() {
  const { user } = useCurrentUser();
  const courses = getCourses(); // In real app, this might be fetched based on user enrollment

  // Simplified: Show first 2 courses as "active" with some progress calculation
  const activeCourses: EnrichedCourse[] = courses.slice(0, 2).map(course => {
    const completedInCourse = course.modules.filter(m => user?.completedModules.includes(m.id)).length;
    const progress = course.modules.length > 0 ? (completedInCourse / course.modules.length) * 100 : 0;
    
    // Find last accessed module (simplified logic, could be based on timestamps)
    let lastAccessedModule: Module | undefined;
    let lastAccessedModuleCourseId: string | undefined;

    if (user?.completedModules && user.completedModules.length > 0) {
      const lastCompletedModuleId = user.completedModules[user.completedModules.length - 1];
      if (course.modules.find(m => m.id === lastCompletedModuleId)) {
         lastAccessedModule = course.modules.find(m => m.id === lastCompletedModuleId);
         lastAccessedModuleCourseId = course.id;
      }
    }
    if (!lastAccessedModule && course.modules.length > 0) {
        // If no completed modules in this course, pick the first one
        const firstUncompleted = course.modules.find(m => !user?.completedModules.includes(m.id));
        if (firstUncompleted) {
            lastAccessedModule = firstUncompleted;
            lastAccessedModuleCourseId = course.id;
        } else { // All completed
            lastAccessedModule = course.modules[course.modules.length - 1];
            lastAccessedModuleCourseId = course.id;
        }
    }


    return { ...course, progress, lastAccessedModule, lastAccessedModuleCourseId };
  });


  if (!user) {
    return (
      <div className="animate-in fade-in duration-500">
        <h2 className="text-2xl font-semibold mb-4">Continue Learning</h2>
        <p className="text-muted-foreground">Loading your courses...</p>
      </div>
    );
  }
  
  if (activeCourses.length === 0) {
    return (
       <Card className="text-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
        <CardHeader>
          <BookOpenText className="mx-auto h-12 w-12 text-primary" />
          <CardTitle className="mt-4">No Active Courses Yet</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Start your learning journey by exploring our course catalog.
          </CardDescription>
          <Button asChild className="mt-4">
            <Link href="/courses">Explore Courses</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="animate-in fade-in duration-500">
      <h2 className="text-2xl font-semibold mb-4">Continue Learning</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {activeCourses.map((course, index) => (
          <Card 
            key={course.id} 
            className="shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:scale-103 hover:-translate-y-0.5 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {course.imageUrl && (
              <div className="relative h-40 w-full">
                <Image 
                  src={course.imageUrl} 
                  alt={course.title} 
                  layout="fill" 
                  objectFit="cover"
                  data-ai-hint="online course education" 
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-xl">{course.title}</CardTitle>
              <CardDescription>{course.description.substring(0,100)}...</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-2">
                <Progress value={course.progress} className="w-full h-2" />
                <p className="text-xs text-muted-foreground mt-1">{Math.round(course.progress)}% complete</p>
              </div>
              {course.lastAccessedModule && course.lastAccessedModuleCourseId && (
                <Button asChild variant="default" size="sm" className="w-full bg-primary hover:bg-primary/80 text-primary-foreground">
                  <Link href={`/courses/${course.lastAccessedModuleCourseId}/module/${course.lastAccessedModule.id}`}>
                    <PlayCircle className="mr-2 h-4 w-4" /> Continue: {course.lastAccessedModule.title}
                  </Link>
                </Button>
              )}
            </CardContent>
             <CardFooter>
                 {course.category && <Badge variant="secondary">{course.category}</Badge>}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

