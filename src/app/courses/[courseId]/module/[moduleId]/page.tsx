
"use client"; // This page interacts with client-side hooks and AI components

import { useParams, notFound, useRouter } from 'next/navigation';
import { getModuleById } from '@/lib/data'; // Assuming this is fine for client-side for demo
import ModuleContentDisplay from '@/components/modules/ModuleContentDisplay';
import QuizGeneratorClient from '@/components/modules/QuizGeneratorClient';
import DiscussionForumPlaceholder from '@/components/modules/DiscussionForumPlaceholder';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import type { Module } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = typeof params.courseId === 'string' ? params.courseId : '';
  const moduleId = typeof params.moduleId === 'string' ? params.moduleId : '';

  const [module, setModule] = useState<Module | undefined | null>(undefined); // undefined: loading, null: not found

  useEffect(() => {
    if (courseId && moduleId) {
      const fetchedModule = getModuleById(courseId, moduleId);
      setModule(fetchedModule || null);
    }
  }, [courseId, moduleId]);

  if (module === undefined) { // Loading state
    return (
      <div className="container mx-auto py-8 space-y-6">
        <Skeleton className="h-8 w-3/4 mb-4" /> {/* Breadcrumb skeleton */}
        <Skeleton className="h-10 w-1/2 mb-6" /> {/* Back button skeleton */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64 w-full rounded-lg" /> {/* Module content skeleton */}
          </div>
          <div className="lg:col-span-1 space-y-6">
            <Skeleton className="h-96 w-full rounded-lg" /> {/* Quiz generator skeleton */}
          </div>
        </div>
        <Skeleton className="h-48 w-full rounded-lg" /> {/* Discussion forum skeleton */}
      </div>
    );
  }
  
  if (module === null) {
    return (
      <div className="container mx-auto py-8 text-center">
        <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Module Not Found</AlertTitle>
          <AlertDescription>
            The module you are looking for does not exist.
            <Button variant="link" asChild onClick={() => router.back()} className="block mt-2">
                Go Back
            </Button>
             <Link href={`/courses/${courseId}`} className="block mt-2 underline">Return to Course</Link>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Breadcrumb className="mb-6">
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
            <BreadcrumbLink asChild><Link href={`/courses/${courseId}`}>{courseId}</Link></BreadcrumbLink> {/* Replace with actual course title if available */}
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{module.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Button variant="outline" onClick={() => router.back()} className="mb-6">
        <ChevronLeft className="mr-2 h-4 w-4" /> Back to Course
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ModuleContentDisplay module={module} />
        </div>
        <aside className="lg:col-span-1 space-y-8">
          <QuizGeneratorClient module={module} />
        </aside>
      </div>
      <DiscussionForumPlaceholder />
    </div>
  );
}
