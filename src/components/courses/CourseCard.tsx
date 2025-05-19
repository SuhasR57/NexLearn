
"use client";

import Link from 'next/link';
import Image from 'next/image';
import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, CheckCircle, PlusCircle } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { user, enrollInCourse, isLoading } = useCurrentUser();
  
  const isEnrolled = user?.enrolledCourseIds.includes(course.id) || false;

  const handleEnroll = () => {
    if (!isLoading && user) {
      enrollInCourse(course.id);
    }
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      {course.imageUrl ? (
        <div className="relative w-full h-48">
          <Image
            src={course.imageUrl}
            alt={course.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint="education online learning"
          />
        </div>
      ) : (
        <div className="flex items-center justify-center w-full h-48 bg-secondary">
          <BookOpen className="w-16 h-16 text-muted-foreground" />
        </div>
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-xl leading-tight hover:text-primary transition-colors">
          <Link href={`/courses/${course.id}`}>{course.title}</Link>
        </CardTitle>
        {course.category && (
          <Badge variant="outline" className="mt-1 w-fit">{course.category}</Badge>
        )}
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="text-sm line-clamp-3">{course.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-2">
        <span className="text-xs text-muted-foreground">{course.modules.length} Modules</span>
        {isEnrolled ? (
          <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            <Link href={`/courses/${course.id}`}>
              View Course <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button onClick={handleEnroll} variant="default" size="sm" disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <PlusCircle className="mr-1 h-4 w-4" /> Enroll
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
