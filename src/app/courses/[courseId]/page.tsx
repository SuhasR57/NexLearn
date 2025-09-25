
// This needs to be a client component to use the useCurrentUser hook for progress
"use client"; 

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { getCourseById, getCourses } from '@/lib/data'; // Can be called client-side for this structure
import ModuleListItem from '@/components/courses/ModuleListItem';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Skeleton } from '@/components/ui/skeleton'; // Corrected import
import { AlertCircle, BookOpen, BookText } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = typeof params.courseId === 'string' ? params.courseId : '';
  
  // Note: Calling getCourseById (which reads from static data) on client is fine for this example.
  // In a real app with dynamic data, this page might be a server component fetching course data,
  // and module locking logic would be handled by passing user progress to client components or handling on server.
  const course = getCourseById(courseId);
  const { user, isLoading: userLoading } = useCurrentUser();

  if (userLoading) {
    return (
      <div className="container mx-auto py-8 space-y-6">
        <Skeleton className="h-8 w-1/2 mb-4" /> {/* Breadcrumb skeleton */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-12 w-3/4" /> {/* Title skeleton */}
            <Skeleton className="h-20 w-full" /> {/* Description skeleton */}
            <Skeleton className="h-10 w-48 mt-2" /> {/* Button skeleton */}
          </div>
          <div className="md:col-span-1">
            <Skeleton className="h-64 w-full rounded-lg" /> {/* Image skeleton */}
          </div>
        </div>
        <div>
          <Skeleton className="h-10 w-1/4 mb-4" /> {/* Modules title skeleton */}
          <div className="space-y-4">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-24 w-full rounded-lg" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    // If course data is fetched async and can be undefined while loading, show loading state
    // For static data, if not found, it means it's a 404.
    // notFound() can only be used in Server Components. We'll show a message.
     return (
      <div className="container mx-auto py-8 text-center">
        <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Course Not Found</AlertTitle>
          <AlertDescription>
            The course you are looking for does not exist or could not be loaded.
            <Link href="/courses" className="block mt-2 underline">Return to Courses</Link>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/">Dashboard</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/courses">Courses</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{course.title}</h1>
          <p className="text-lg text-muted-foreground">{course.description}</p>
          {course.openStaxBookUrl && (
            <Button asChild variant="outline" className="mt-2">
              <Link href={course.openStaxBookUrl} target="_blank" rel="noopener noreferrer">
                <BookText className="mr-2 h-4 w-4" />
                View Full Book on OpenStax
              </Link>
            </Button>
          )}
        </div>
        <div className="md:col-span-1 md:order-first">
          {course.imageUrl ? (
            <Image
              src={course.imageUrl}
              alt={course.title}
              width={600}
              height={400}
              className="rounded-lg shadow-md object-cover aspect-[3/2] w-full"
              data-ai-hint="education online course"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-secondary rounded-lg shadow-md aspect-[3/2]">
              <BookOpen className="w-24 h-24 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Modules</h2>
        {course.modules.length === 0 ? (
          <p className="text-muted-foreground">No modules available for this course yet.</p>
        ) : (
          <div className="space-y-4">
            {course.modules.map((module) => {
              const isCompleted = user?.completedModules.includes(module.id) || false;
              const isLocked = module.prerequisites.some(prereqId => !user?.completedModules.includes(prereqId));
              return (
                <ModuleListItem
                  key={module.id}
                  courseId={course.id}
                  module={module}
                  isLocked={isLocked}
                  isCompleted={isCompleted}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// This static generation part is tricky if the page needs to be dynamic due to user progress.
// For a fully dynamic page based on user state, this might not be suitable or would need revalidation.
// Given the current structure relying on client-side `useCurrentUser`, this page effectively becomes client-rendered for content dependent on user state.
// export async function generateStaticParams() {
//   const courses = getCourses(); // Assuming this function can be called at build time
//   return courses.map((course) => ({
//     courseId: course.id,
//   }));
// }
