
"use client"; // Required to use hooks like useCurrentUser

import CourseCard from '@/components/courses/CourseCard';
import { getCourses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { useCurrentUser } from '@/hooks/useCurrentUser'; // Import useCurrentUser
import { Skeleton } from '@/components/ui/skeleton'; // For loading state

export default function CoursesPage() {
  const courses: Course[] = getCourses();
  const { user, isLoading } = useCurrentUser(); // Get user and loading state

  if (isLoading) {
    // Show skeleton loaders while user data is loading
    return (
      <div className="container mx-auto py-8">
        <Skeleton className="h-10 w-1/2 mb-8 mx-auto" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Explore Our Courses</h1>
      {courses.length === 0 ? (
        <p className="text-center text-muted-foreground">No courses available at the moment. Please check back later.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

// Skeleton component for course cards
function CardSkeleton() {
  return (
    <div className="flex flex-col h-full overflow-hidden shadow-lg rounded-lg border bg-card">
      <Skeleton className="w-full h-48" />
      <div className="p-4 pb-2">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/4 mt-1" />
      </div>
      <div className="p-4 flex-grow">
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <div className="p-4 flex justify-between items-center pt-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-8 w-1/4" />
      </div>
    </div>
  );
}
