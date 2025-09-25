
"use client";

import * as React from 'react';
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, CheckCircle2, UserCircle, Activity, Clock, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAllModules, getCourses, getCourseById } from '@/lib/data'; // Import getCourses
import type { Module, Course as CourseType } from '@/lib/types'; // Import Course type
import { Progress } from "@/components/ui/progress"; // Import Progress component
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { format, parseISO } from 'date-fns';


interface DailyTimeChartData {
  date: string; // Formatted date string for display
  originalDate: string; // YYYY-MM-DD for sorting
  time: number; // Time in minutes
}

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const [chartData, setChartData] = React.useState<DailyTimeChartData[]>([]);
  const [enrolledCoursesDetails, setEnrolledCoursesDetails] = React.useState<CourseType[]>([]);

  React.useEffect(() => {
    if (user && user.dailyTimeSpent) {
      const data: DailyTimeChartData[] = Object.entries(user.dailyTimeSpent)
        .map(([dateString, timeSpent]) => ({
          originalDate: dateString,
          date: format(parseISO(dateString), 'MMM d'), // Format date e.g., "Jul 15"
          time: timeSpent,
        }))
        .sort((a, b) => a.originalDate.localeCompare(b.originalDate)); // Sort by original date string
      setChartData(data);
    }
    if (user && user.enrolledCourseIds) {
      const details = user.enrolledCourseIds
        .map(id => getCourseById(id))
        .filter(course => course !== undefined) as CourseType[];
      setEnrolledCoursesDetails(details);
    }
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="container mx-auto py-8 animate-in fade-in duration-300">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
             <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
             <Skeleton className="h-8 w-1/2 mx-auto mb-2" />
             <Skeleton className="h-6 w-1/3 mx-auto" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-64 w-full mt-4" /> {/* Placeholder for chart */}
            <Skeleton className="h-40 w-full mt-4" /> {/* Placeholder for courses progress */}
          </CardContent>
        </Card>
      </div>
    );
  }

  const chartConfig = {
    time: {
      label: "Time Spent (min)",
      color: "hsl(var(--primary))",
    },
  };


  return (
    <div className="container mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <Card className="max-w-3xl mx-auto shadow-xl">
        <CardHeader className="items-center text-center p-6 bg-muted/30">
          <Avatar className="h-24 w-24 mb-4 ring-4 ring-primary ring-offset-2 ring-offset-background">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile person" />
            <AvatarFallback className="text-4xl">{user.name?.[0]?.toUpperCase() ?? 'U'}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl md:text-3xl font-bold">{user.name}</CardTitle>
          <CardDescription className="text-md md:text-lg text-muted-foreground">Learner Profile</CardDescription>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard icon={<Flame className="text-orange-500" />} title="Study Streak" value={`${user.streak} Days`} />
            <InfoCard icon={<CheckCircle2 className="text-accent" />} title="Modules Completed" value={user.completedModules.length.toString()} />
          </div>
          
          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center">
              <BookOpen className="mr-2 h-5 w-5 text-primary" /> My Enrolled Courses & Progress
            </h3>
            {enrolledCoursesDetails.length > 0 ? (
              <div className="space-y-4">
                {enrolledCoursesDetails.map(course => {
                  const completedInCourse = course.modules.filter(m => user.completedModules.includes(m.id)).length;
                  const progress = course.modules.length > 0 ? (completedInCourse / course.modules.length) * 100 : 0;
                  return (
                    <Card key={course.id} className="p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-center mb-2 flex-wrap gap-2">
                        <Link href={`/courses/${course.id}`} className="text-md font-semibold text-primary hover:underline">{course.title}</Link>
                        <span className="text-xs text-muted-foreground shrink-0">{completedInCourse} / {course.modules.length} modules</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1 text-right">{progress.toFixed(0)}% complete</p>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">You are not enrolled in any courses yet. <Link href="/courses" className="text-primary underline">Explore courses</Link> to get started!</p>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center">
              <Activity className="mr-2 h-5 w-5 text-primary" /> Activity Overview
            </h3>
            
            {chartData.length > 0 ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Clock className="mr-2 h-5 w-5 text-primary" />
                    Daily Time Spent
                  </CardTitle>
                  <CardDescription>Your learning activity over the recent days.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis 
                          dataKey="date" 
                          tickLine={false} 
                          axisLine={false} 
                          tickMargin={8}
                          interval={chartData.length > 7 ? Math.floor(chartData.length / 7) : 0} // Show fewer labels if many data points
                          tick={{ fontSize: 10 }}
                        />
                        <YAxis 
                          tickFormatter={(value) => `${value} min`}
                          tickLine={false}
                          axisLine={false}
                          tickMargin={8}
                          width={50}
                        />
                        <Tooltip
                          cursor={{ strokeDasharray: '3 3' }}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="time" 
                          stroke="var(--color-time)" 
                          strokeWidth={2} 
                          dot={{ r: 4, fill: 'var(--color-time)', strokeWidth:1, stroke: 'var(--background)' }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            ) : (
               <p className="text-sm text-muted-foreground mb-6">No activity data yet. Start learning to see your progress!</p>
            )}
          </div>
          
          <Separator />
          
          <div className="text-center">
             <Button asChild variant="outline">
                <Link href="/settings">Edit Profile & Settings</Link>
             </Button>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

function InfoCard({ icon, title, value }: InfoCardProps) {
  return (
    <Card className="p-4 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 bg-background hover:bg-secondary/30 transform transition-all duration-300 ease-out hover:scale-105 animate-in fade-in zoom-in-95 duration-300">
      <div className="p-3 rounded-full bg-primary/10 text-primary">
        {React.cloneElement(icon as React.ReactElement, { className: "h-6 w-6" })}
      </div>
      <div className="text-center sm:text-left">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </Card>
  )
}
