
"use client";

import type { User } from '@/lib/types';
import { initialMockUserForClient, getMockUser as getInitialUser } from '@/lib/data';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';
import { useState, useCallback, useEffect } from 'react';

// In a real app, this would involve API calls and potentially a global state manager like Zustand or Context.
// For this demo, we'll use localStorage to persist some changes across refreshes for a better UX.

const LOCAL_STORAGE_KEY = 'learnBoostUser';

export function useCurrentUser() {
  const [user, setUserState] = useState<User | null>(null);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        // Basic validation, could be more robust
        if (parsedUser && parsedUser.id === DEFAULT_MOCK_USER_ID) {
          setUserState(parsedUser);
          return;
        }
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
      }
    }
    // If no valid stored user, initialize with mock data
    setUserState(getInitialUser(DEFAULT_MOCK_USER_ID));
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
      
      // Simplified streak logic (assumes completion contributes to streak)
      // Real logic would involve checking daily completion against goals and dates
      const newCompletedToday = (prevUser.completedToday || 0) + 1;
      let newStreak = prevUser.streak;
      if (newCompletedToday >= prevUser.dailyGoal && !prevUser.completedModules.includes(moduleId) /* only increment streak for new module completion */) {
         // This logic is simplified, in reality you'd check if daily goal met for the first time today
        newStreak = (prevUser.streak || 0) + 1;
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

  const resetProgress = useCallback(() => {
    const pristineUser = getInitialUser(DEFAULT_MOCK_USER_ID);
    setUserState(pristineUser);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(pristineUser));
  }, []);

  return { user, completeModule, updateUser, isLoading: user === null, resetProgress };
}
