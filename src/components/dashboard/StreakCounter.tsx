
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Skeleton } from "@/components/ui/skeleton";

export default function StreakCounter() {
  const { user, isLoading } = useCurrentUser();

  if (isLoading || !user) {
    return (
      <Card className="animate-in fade-in duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
          <Flame className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-1/4 mb-1" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:scale-103 animate-in fade-in slide-in-from-left-4 duration-500 ease-out">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Study Streak</CardTitle>
        <Flame className="h-6 w-6 text-orange-500" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary">{user.streak} Days</div>
        <p className="text-xs text-muted-foreground mt-1">
          Keep it up! You've completed {user.completedToday}/{user.dailyGoal} of your daily goal.
        </p>
      </CardContent>
    </Card>
  );
}

