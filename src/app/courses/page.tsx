
import CourseCard from '@/components/courses/CourseCard';
import { getCourses } from '@/lib/data';
import type { Course } from '@/lib/types';

export default async function CoursesPage() {
  const courses: Course[] = getCourses();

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
