
"use client";

import type { User } from '@/lib/types';
import { initialMockUserForClient, getMockUser as getInitialUser, getCourses } from '@/lib/data';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';
import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

// In a real app, this would involve API calls and potentially a global state manager like Zustand or Context.
// For this demo, we'll use localStorage to persist some changes across refreshes for a better UX.

const LOCAL_STORAGE_KEY = 'learnBoostUser';

export function useCurrentUser() {
  const [user, setUserState] = useState<User | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        // Basic validation, could be more robust
        if (parsedUser && parsedUser.id === DEFAULT_MOCK_USER_ID) {
          // Ensure enrolledCourseIds is an array
          parsedUser.enrolledCourseIds = Array.isArray(parsedUser.enrolledCourseIds) ? parsedUser.enrolledCourseIds : ['course1'];
          if (parsedUser.enrolledCourseIds.length === 0 && getCourses().length > 0) { // Ensure default enrollment if empty
            parsedUser.enrolledCourseIds = [getCourses()[0].id];
          }
          setUserState(parsedUser);
          return;
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
      }
    }
    // If no valid stored user, initialize with mock data (which includes default enrollment)
    const initialUser = getInitialUser(DEFAULT_MOCK_USER_ID);
    if (initialUser.enrolledCourseIds.length === 0 && getCourses().length > 0) {
        initialUser.enrolledCourseIds = [getCourses()[0].id]; // Ensure default enrollment for fresh user
    }
    setUserState(initialUser);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialUser));
  }, []);
  
  const updateUser = useCallback((updatedUser: User) => {
    setUserState(updatedUser);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUser));
  }, []);

  const completeModule = useCallback((moduleId: string, score: number) => {
    setUserState(prevUser => {
      if (!prevUser) return null;

      const newCompletedModules = prevUser.completedModules.includes(moduleId)
        ? prevUser.completedModules
        : [...prevUser.completedModules, moduleId];
      
      const newPerformanceData = { ...prevUser.performanceData, [moduleId]: score };
      
      let newCompletedToday = prevUser.completedToday || 0;
      let newStreak = prevUser.streak;

      // Only increment completedToday and potentially streak for the first completion of this module *today*
      // This logic is simplified; real streak logic would involve date checks.
      if (!prevUser.completedModules.includes(moduleId)) { // If module is newly completed
        newCompletedToday += 1;
        if (newCompletedToday >= prevUser.dailyGoal) {
          newStreak = (prevUser.streak || 0) + 1; 
          // In a real app, you'd also track if daily goal was already met today to prevent multiple streak increments.
        }
      }


      const updatedUser = {
        ...prevUser,
        completedModules: newCompletedModules,
        performanceData: newPerformanceData,
        completedToday: newCompletedToday,
        streak: newStreak,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  const enrollInCourse = useCallback((courseId: string) => {
    setUserState(prevUser => {
      if (!prevUser) return null;
      if (prevUser.enrolledCourseIds.includes(courseId)) return prevUser; // Already enrolled

      const updatedUser = {
        ...prevUser,
        enrolledCourseIds: [...prevUser.enrolledCourseIds, courseId],
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUser));
      toast({
        title: "Successfully Enrolled!",
        description: `You are now enrolled in this course.`,
      });
      return updatedUser;
    });
  }, [toast]);

  const unenrollFromCourse = useCallback((courseId: string) => {
    setUserState(prevUser => {
      if (!prevUser) return null;
      const updatedUser = {
        ...prevUser,
        enrolledCourseIds: prevUser.enrolledCourseIds.filter(id => id !== courseId),
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedUser));
      toast({
        title: "Successfully Unenrolled",
        description: `You have been unenrolled from this course.`,
        variant: "default",
      });
      return updatedUser;
    });
  }, [toast]);


  const resetProgress = useCallback(() => {
    const pristineUser = getInitialUser(DEFAULT_MOCK_USER_ID);
     // Ensure default enrollment on reset if list is empty
    if (pristineUser.enrolledCourseIds.length === 0 && getCourses().length > 0) {
        pristineUser.enrolledCourseIds = [getCourses()[0].id];
    }
    setUserState(pristineUser);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(pristineUser));
     toast({
        title: "Progress Reset",
        description: "Your learning progress has been reset to default.",
    });
  }, [toast]);

  return { user, completeModule, updateUser, isLoading: user === null, resetProgress, enrollInCourse, unenrollFromCourse };
}
