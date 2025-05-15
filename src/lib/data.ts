
import type { Course, Module, User } from '@/lib/types';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';

const coursesData: Course[] = [
  {
    id: 'course1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build your first website.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Programming',
    modules: [
      {
        id: 'module1_1',
        title: 'HTML Basics',
        description: 'Understand the structure of web pages with HTML.',
        content: `HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications.
        Key concepts:
        - Tags: Elements like <p>, <h1>, <div>.
        - Attributes: Provide additional information about elements, e.g., <img src="image.jpg">.
        - Document Structure: html, head, body.
        Example:
        <!DOCTYPE html>
        <html>
        <head>
            <title>Page Title</title>
        </head>
        <body>
            <h1>My First Heading</h1>
            <p>My first paragraph.</p>
        </body>
        </html>
        Practice creating a simple HTML page with a heading, a paragraph, and an image.`,
        prerequisites: [],
        estimatedTime: '45 mins',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_2',
        title: 'CSS Fundamentals',
        description: 'Style your web pages with CSS for beautiful designs.',
        content: `CSS (Cascading Style Sheets) is used to style and lay out web pages.
        Key concepts:
        - Selectors: Target HTML elements (e.g., p, .class, #id).
        - Properties: Define styles (e.g., color, font-size, margin).
        - Box Model: Content, padding, border, margin.
        Example:
        p {
          color: blue;
          font-size: 16px;
        }
        Practice styling the HTML page you created in the previous module. Change colors, fonts, and spacing.`,
        prerequisites: ['module1_1'],
        estimatedTime: '1 hour',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_3',
        title: 'JavaScript Essentials',
        description: 'Add interactivity to your websites with JavaScript.',
        content: `JavaScript is a programming language that enables interactive web pages.
        Key concepts:
        - Variables: Store data (e.g., let name = "Alice";).
        - Functions: Perform tasks.
        - DOM Manipulation: Change HTML content and structure.
        - Events: Respond to user actions (e.g., clicks).
        Example:
        document.getElementById("myButton").onclick = function() {
          alert("Button clicked!");
        };
        Practice adding a button to your HTML page that shows an alert when clicked.`,
        prerequisites: ['module1_2'],
        estimatedTime: '1.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course2',
    title: 'Advanced English Grammar',
    description: 'Master complex grammar rules and improve your writing skills.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Language Arts',
    modules: [
      {
        id: 'module2_1',
        title: 'Verb Tenses',
        description: 'Deep dive into simple, continuous, perfect, and perfect continuous tenses.',
        content: `Understanding verb tenses is crucial for clear communication.
        Simple Tenses: Present, Past, Future (e.g., I walk, I walked, I will walk).
        Continuous Tenses: Actions in progress (e.g., I am walking, I was walking, I will be walking).
        Perfect Tenses: Actions completed at a certain point (e.g., I have walked, I had walked, I will have walked).
        Perfect Continuous Tenses: Duration of an action up to a certain point.
        Practice forming sentences with each tense and identify their usage in texts.`,
        prerequisites: [],
        estimatedTime: '1 hour',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module2_2',
        title: 'Clauses and Conjunctions',
        description: 'Learn to connect ideas effectively using different types of clauses and conjunctions.',
        content: `Clauses are groups of words with a subject and a verb.
        Independent Clause: Can stand alone as a sentence.
        Dependent Clause: Cannot stand alone, needs an independent clause.
        Conjunctions: Connect words, phrases, or clauses (e.g., and, but, or, because, although).
        Subordinating Conjunctions: Introduce dependent clauses (e.g., while, if, since).
        Coordinating Conjunctions: Join elements of equal grammatical rank.
        Practice identifying and creating sentences with different clause structures and conjunctions.`,
        prerequisites: ['module2_1'],
        estimatedTime: '1.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
];

const mockUser: User = {
  id: DEFAULT_MOCK_USER_ID,
  name: 'Alex Learner',
  avatarUrl: 'https://placehold.co/100x100.png',
  streak: 5,
  dailyGoal: 1, // Complete 1 module/quiz
  completedToday: 0,
  completedModules: ['module1_1'], // Example: completed the first module of course 1
  performanceData: { 'module1_1': 85 }, // Scored 85 on module1_1
};

export const getCourses = (): Course[] => coursesData;

export const getCourseById = (id: string): Course | undefined => coursesData.find(c => c.id === id);

export const getModuleById = (courseId: string, moduleId: string): Module | undefined => {
  const course = getCourseById(courseId);
  return course?.modules.find(m => m.id === moduleId);
};

export const getAllModules = (): Module[] => {
  return coursesData.flatMap(course => course.modules);
};

export const getMockUser = (userId: string): User => {
  if (userId === mockUser.id) {
    return { ...mockUser }; // Return a copy to prevent direct mutation of mockUser
  }
  // Basic fallback for unknown user ID
  return {
    id: userId,
    name: `User ${userId}`,
    avatarUrl: 'https://placehold.co/100x100.png',
    streak: 0,
    dailyGoal: 1,
    completedToday: 0,
    completedModules: [],
    performanceData: {},
  };
};

export const initialMockUserForClient: User = { ...mockUser };
