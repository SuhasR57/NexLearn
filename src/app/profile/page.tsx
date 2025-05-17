
"use client";

import * as React from 'react';
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, CheckCircle2, BarChart3, UserCircle, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAllModules } from '@/lib/data'; // To map module IDs to titles
import type { Module } from '@/lib/types';
import {
  BarChart,
  Bar,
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

interface PerformanceChartData {
  name: string; // Module title
  score: number;
}

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const [chartData, setChartData] = React.useState<PerformanceChartData[]>([]);
  const [allModulesMap, setAllModulesMap] = React.useState<Map<string, string>>(new Map());

  React.useEffect(() => {
    // Create a map of moduleId to moduleTitle for easier lookup
    const modules = getAllModules();
    const map = new Map<string, string>();
    modules.forEach(module => map.set(module.id, module.title));
    setAllModulesMap(map);
  }, []);

  React.useEffect(() => {
    if (user && user.performanceData && allModulesMap.size > 0) {
      const data: PerformanceChartData[] = Object.entries(user.performanceData)
        .map(([moduleId, score]) => ({
          name: allModulesMap.get(moduleId) || moduleId, // Use module title if available, else ID
          score: score,
        }))
        .filter(item => item.score !== undefined); // Ensure score exists
      setChartData(data);
    }
  }, [user, allModulesMap]);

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
          </CardContent>
        </Card>
      </div>
    );
  }

  const performanceEntries = Object.entries(user.performanceData);
  const chartConfig = {
    score: {
      label: "Score",
      color: "hsl(var(--primary))",
    },
  };


  return (
    <div className="container mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader className="items-center text-center p-6 bg-muted/30">
          <Avatar className="h-24 w-24 mb-4 ring-4 ring-primary ring-offset-2 ring-offset-background">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile person" />
            <AvatarFallback className="text-4xl">{user.name?.[0]?.toUpperCase() ?? 'U'}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl font-bold">{user.name}</CardTitle>
          <CardDescription className="text-lg text-muted-foreground">Learner Profile</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoCard icon={<Flame className="text-orange-500" />} title="Study Streak" value={`${user.streak} Days`} />
            <InfoCard icon={<CheckCircle2 className="text-accent" />} title="Modules Completed" value={user.completedModules.length.toString()} />
          </div>
          
          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center">
              <BarChart3 className="mr-2 h-5 w-5 text-primary" /> Performance Overview
            </h3>
            {performanceEntries.length > 0 ? (
              <ul className="space-y-2 mb-6">
                {performanceEntries.map(([moduleId, score]) => (
                  <li key={moduleId} className="flex justify-between items-center p-3 bg-secondary/50 rounded-md text-sm hover:bg-secondary/70 transition-colors">
                    <span>Module: <span className="font-medium">{allModulesMap.get(moduleId) || moduleId}</span></span>
                    <span className={`font-semibold ${score >= 70 ? 'text-accent' : 'text-destructive'}`}>
                      Score: {score}%
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground mb-6">No performance data yet. Complete some quizzes!</p>
            )}

            {chartData.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <TrendingUp className="mr-2 h-5 w-5 text-primary" />
                    Module Scores Chart
                  </CardTitle>
                  <CardDescription>Your scores across different modules.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          tickLine={false} 
                          axisLine={false} 
                          tickMargin={8}
                          angle={-25} // Angle labels for better fit if names are long
                          textAnchor="end"
                          height={60} // Adjust height to accommodate angled labels
                          interval={0} // Show all labels
                          tick={{ fontSize: 10 }}
                        />
                        <YAxis 
                          domain={[0, 100]} 
                          tickFormatter={(value) => `${value}%`}
                          tickLine={false}
                          axisLine={false}
                          tickMargin={8}
                        />
                        <Tooltip
                          cursor={{ fill: 'hsl(var(--muted))', radius: 4 }}
                          content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Legend />
                        <Bar dataKey="score" fill="var(--color-score)" radius={4} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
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
    <Card className="p-4 flex items-center space-x-4 bg-background hover:bg-secondary/30 transform transition-all duration-300 ease-out hover:scale-105 animate-in fade-in zoom-in-95 duration-300">
      <div className="p-3 rounded-full bg-primary/10 text-primary">
        {React.cloneElement(icon as React.ReactElement, { className: "h-6 w-6" })}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </Card>
  )
}

    