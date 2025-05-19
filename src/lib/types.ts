
export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
  streak: number;
  dailyGoal: number;
  completedToday: number;
  completedModules: string[];
  performanceData: Record<string, number>; // moduleId: score (0-100)
  dailyTimeSpent?: Record<string, number>; // date (YYYY-MM-DD): minutes
  enrolledCourseIds: string[];
}

export interface AiQuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string; // Optional explanation for the correct answer
}

export interface Quiz {
  id: string;
  moduleId: string;
  questions: AiQuizQuestion[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  content: string; // Main textual content for the module
  videoUrls?: string[]; // Optional array of URLs for embeddable videos
  prerequisites: string[]; // IDs of modules that must be completed first
  estimatedTime: string; // e.g., "30 mins"
  imageUrl?: string; // Optional image for the module card
}

export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  modules: Module[];
  category?: string; // e.g., "Programming", "Language Arts"
  openStaxBookUrl?: string; // Optional URL to the OpenStax book page
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system'; // 'assistant' for AI, 'system' for status/feedback
  content: string;
}
