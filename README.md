
# NexLearn: Adaptive MOOC Platform

NexLearn is an innovative, adaptive Massive Open Online Course (MOOC) platform designed to provide a personalized and engaging learning experience. It leverages AI to tailor content, offer dynamic quizzes, and provide intelligent feedback, helping users maximize course completion and understanding.

## Features

NexLearn is packed with features to create a rich and effective learning environment:

*   **Adaptive Learning Paths:** Modules unlock progressively as users master concepts, ensuring a solid foundation before moving to advanced topics.
*   **AI-Powered Quizzes:** Dynamically generated quizzes tailored to module content, covering a range of difficulty levels.
*   **Personalized Recommendations:** AI-driven suggestions for the next module based on a user's learning journey and performance.
*   **Study Streaks & Motivation:** Users can build and maintain study streaks, track daily goals, and view their progress on their profile.
*   **Rich Module Content:** Modules include comprehensive text-based lessons and can feature multiple video lectures.
*   **Text-to-Speech for Modules:** Reading material within modules can be read aloud using the browser's Speech Synthesis API.
*   **Smart Supplementary Content:**
    *   **AI-Driven Feedback:** After quizzes, users receive AI-generated suggestions for further study, including analysis of common mistakes if applicable.
    *   **Targeted Video Suggestions:** Based on quiz performance, specific videos from the module's lecture list are recommended and can be embedded directly on the results page.
*   **Course Enrollment:** Users can browse a catalog of courses and enroll in those that interest them.
*   **User Profile & Progress Tracking:**
    *   Displays study streak, completed modules, and enrolled courses.
    *   Shows detailed progress (percentage completion) for each enrolled course.
    *   Visualizes daily time spent on learning activities through a chart.
*   **User Settings:** Allows users to update basic profile information (name, avatar URL) and toggle UI preferences like Dark/Light theme.
*   **Draggable Notebook:** A floating, non-modal notebook for users to take notes while browsing content. Notes can be downloaded as a `.txt` file.
*   **Draggable AI Chatbot:**
    *   **Doubt Clarification:** An AI assistant to answer student questions about course material or general academic concepts.
    *   **Text-Based Pronunciation Helper:** Users can type an English word or phrase, and the AI provides textual tips on how to pronounce it.
*   **Educational Games:** A "Recreation Zone" with games to take a break and challenge skills:
    *   Memory Match Challenge
    *   Typing Speed Test
    *   Sliding Tile Puzzle
*   **Responsive Design:** The platform is designed to be usable across various screen sizes.
*   **Light/Dark Theme:** Users can toggle between light and dark themes for comfortable viewing.
*   **Tech Stack:** Built with Next.js (App Router), React, ShadCN UI, Tailwind CSS, and Genkit (for AI functionalities).

## Requirements

To run this project locally, you will need:

*   **Node.js:** Version 18.x or higher is recommended.
*   **Package Manager:** `npm` or `yarn`.
*   **Google AI API Key:** For the AI features powered by Genkit to work, you need a Google AI API Key.
    1.  Create a `.env` file in the root of the project (you can copy `.env.example` if it exists).
    2.  Add your API key to the `.env` file: `GOOGLE_API_KEY=YOUR_API_KEY_HERE`
*   **Browser with Speech Synthesis API:** For the "Read Aloud" feature in modules to work. Most modern browsers support this.

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd nextlearn-platform
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the project root and add your `GOOGLE_API_KEY`:
    ```env
    GOOGLE_API_KEY=YOUR_API_KEY_HERE
    ```

4.  **Run the development server for the Next.js app:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
    This will typically start the application on `http://localhost:9002`.

5.  **Run the Genkit development server (in a separate terminal):**
    For AI features to be available, Genkit needs to be running.
    ```bash
    npm run genkit:dev
    # or
    yarn genkit:dev
    ```
    This will start the Genkit developer UI, typically on `http://localhost:4000`, and make the AI flows available to the Next.js application.

## Project File Structure

Here's an overview of the main directories and files in the project:

```
.
├── public/                   # Static assets (images, fonts if not using next/font)
├── src/
│   ├── app/                  # Next.js App Router: Pages, layouts, route handlers
│   │   ├── courses/          # Course listing, detail, and module pages
│   │   │   └── [courseId]/
│   │   │       ├── module/
│   │   │       │   └── [moduleId]/
│   │   │       │       └── page.tsx
│   │   │       └── page.tsx
│   │   │   └── page.tsx
│   │   ├── games/            # Game hub and individual game pages
│   │   │   ├── memory-match/page.tsx
│   │   │   ├── sliding-puzzle/page.tsx
│   │   │   └── typing-speed-test/page.tsx
│   │   │   └── page.tsx
│   │   ├── profile/          # User profile page
│   │   │   └── page.tsx
│   │   ├── settings/         # User settings page
│   │   │   └── page.tsx
│   │   ├── globals.css       # Global styles & Tailwind CSS theme variables
│   │   ├── layout.tsx        # Root layout for the application
│   │   └── page.tsx          # Homepage
│   │
│   ├── ai/                   # Genkit AI integration
│   │   ├── flows/            # Definitions for AI flows (e.g., quiz generation, recommendations)
│   │   │   ├── clarify-doubt-flow.ts
│   │   │   ├── generate-quiz-questions.ts
│   │   │   ├── personalized-recommendations.ts
│   │   │   ├── pronunciation-feedback-flow.ts
│   │   │   ├── quiz-generator.ts
│   │   │   ├── recommend-next-module.ts
│   │   │   └── suggest-supplementary-content.ts
│   │   ├── dev.ts            # Genkit development server entry point
│   │   └── genkit.ts         # Genkit AI client initialization and configuration
│   │
│   ├── components/           # Reusable React components
│   │   ├── chatbot/
│   │   │   └── ChatbotDialog.tsx
│   │   ├── courses/
│   │   │   ├── CourseCard.tsx
│   │   │   └── ModuleListItem.tsx
│   │   ├── dashboard/
│   │   │   ├── ActiveCourses.tsx
│   │   │   ├── RecommendationsClient.tsx
│   │   │   └── StreakCounter.tsx
│   │   ├── games/
│   │   │   ├── MemoryMatchGame.tsx
│   │   │   ├── SlidingPuzzleGame.tsx
│   │   │   └── TypingSpeedTest.tsx
│   │   ├── layout/           # Components related to the overall app shell
│   │   │   ├── AppHeader.tsx
│   │   │   ├── AppShell.tsx
│   │   │   └── AppSidebar.tsx
│   │   ├── modules/          # Components specific to course modules
│   │   │   ├── DiscussionForumPlaceholder.tsx
│   │   │   ├── ModuleContentDisplay.tsx (older, might be deprecated by Tabs in module page)
│   │   │   ├── QuizGeneratorClient.tsx
│   │   │   └── QuizPlayer.tsx
│   │   ├── notebook/
│   │   │   └── NotebookDialog.tsx
│   │   └── ui/               # ShadCN UI components (Button, Card, Dialog, etc.)
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── useCurrentUser.ts # Manages current user state and interactions
│   │   ├── use-mobile.tsx    # Detects mobile viewport for responsive UI
│   │   └── use-toast.ts      # Toast notification system
│   │
│   └── lib/                  # Core logic, utilities, type definitions, mock data
│       ├── config.ts         # Application-level constants (e.g., default user ID)
│       ├── data.ts           # Mock data for courses, modules, and initial user state
│       ├── types.ts          # TypeScript interfaces and type definitions
│       └── utils.ts          # Utility functions (e.g., `cn` for Tailwind class merging)
│
├── .env                      # Environment variables (GOOGLE_API_KEY) - Create from .env.example
├── .eslintrc.json            # ESLint configuration
├── components.json           # ShadCN UI configuration
├── next.config.ts            # Next.js configuration
├── package.json              # Project dependencies and scripts
├── postcss.config.js         # PostCSS configuration
├── README.md                 # This file: Project overview, setup, and guide
├── tailwind.config.ts        # Tailwind CSS configuration
└── tsconfig.json             # TypeScript configuration
```

## Tech Stack

*   **Framework:** Next.js (with App Router)
*   **Language:** TypeScript
*   **UI Components:** ShadCN UI
*   **Styling:** Tailwind CSS
*   **AI Integration:** Genkit (primarily with Google AI models like Gemini)
*   **State Management:** React Context and custom hooks (for user state)
*   **Data Persistence (Demo):** Browser `localStorage` for user progress.

## Future Enhancements (Potential)

*   Full backend integration for user authentication and persistent data storage (e.g., Firebase Firestore).
*   More sophisticated AI features (e.g., adaptive difficulty in quizzes, real-time audio pronunciation analysis).
*   Interactive coding environments or simulations within modules.
*   Community features like discussion forums (beyond current placeholder).
*   Gamification elements like badges and leaderboards.
*   Admin panel for course and user management.

---

This README provides a comprehensive overview of the NexLearn platform.
