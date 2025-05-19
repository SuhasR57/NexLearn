
"use client";

import type { User } from '@/lib/types';
import { initialMockUserForClient, getMockUser as getInitialUser, getCourses } from '@/lib/data';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';
import { useState, useCallback, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const LOCAL_STORAGE_KEY = 'learnBoostUser';

export function useCurrentUser() {
  const [user, setUserState] = useState<User | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        if (parsedUser && parsedUser.id === DEFAULT_MOCK_USER_ID) {
          parsedUser.enrolledCourseIds = Array.isArray(parsedUser.enrolledCourseIds) ? parsedUser.enrolledCourseIds : [];
          const availableCourses = getCourses();
          if (parsedUser.enrolledCourseIds.length === 0 && availableCourses.length > 0) {
            parsedUser.enrolledCourseIds = [availableCourses[0].id]; // Enroll in the first available course
          }
          setUserState(parsedUser);
          return;
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
      }
    }
    
    let initialUser = getInitialUser(DEFAULT_MOCK_USER_ID);
    // Ensure default enrollment for a fresh or reset user if courses exist
    const availableCourses = getCourses();
    if (initialUser.enrolledCourseIds.length === 0 && availableCourses.length > 0) {
        initialUser.enrolledCourseIds = [availableCourses[0].id];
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

      if (!prevUser.completedModules.includes(moduleId)) { 
        newCompletedToday += 1;
        if (newCompletedToday >= prevUser.dailyGoal) {
          newStreak = (prevUser.streak || 0) + 1; 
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
      if (prevUser.enrolledCourseIds.includes(courseId)) return prevUser;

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
    const availableCourses = getCourses();
    if (pristineUser.enrolledCourseIds.length === 0 && availableCourses.length > 0) {
        pristineUser.enrolledCourseIds = [availableCourses[0].id];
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
