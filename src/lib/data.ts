
import type { Course, Module, User } from '@/lib/types';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';

const coursesData: Course[] = [
  {
    id: 'course1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build your first website. This course covers everything from basic syntax to building interactive components.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Programming',
    modules: [
      {
        id: 'module1_1',
        title: 'HTML Basics',
        description: 'Understand the structure of web pages with HTML, the backbone of all websites.',
        content: `HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications. It provides the fundamental structure for content on the internet.
        
        Key concepts:
        - Tags: Elements like <p> (paragraph), <h1> (heading level 1), <div> (division/container), <a> (anchor/link), <img> (image). Tags usually come in pairs: an opening tag and a closing tag (e.g., <p>Text</p>).
        - Attributes: Provide additional information about HTML elements and are always included in the opening tag (e.g., <img src="image.jpg" alt="Description">). 'src' specifies the image source, and 'alt' provides alternative text.
        - Document Structure: A typical HTML document has a specific structure:
          - <!DOCTYPE html>: Declares the document type to be HTML5.
          - <html>: The root element of an HTML page.
          - <head>: Contains meta-information about the HTML document, such as its title, character set, styles, scripts, and other meta data. This content is not displayed on the page itself.
          - <body>: Contains the visible page content (text, images, links, etc.).

        Example of a basic HTML page:
        <!DOCTYPE html>
        <html>
        <head>
            <title>Page Title</title>
            <meta charset="UTF-8">
            <meta name="description" content="A basic HTML example">
        </head>
        <body>
            <h1>My First Heading</h1>
            <p>My first paragraph. This is where your main content will go.</p>
            <a href="https://www.example.com">Visit Example.com</a>
            <img src="https://placehold.co/300x150.png" alt="Placeholder image" data-ai-hint="technology internet">
        </body>
        </html>

        Practice creating a simple HTML page. Try adding different headings (<h1> to <h6>), multiple paragraphs, a list (<ul> or <ol> with <li> items), and an image. Experiment with different attributes for the image tag, like 'width' and 'height'.`,
        videoUrl: 'https://www.youtube.com/embed/ok-plXXHlWw', // Example video
        prerequisites: [],
        estimatedTime: '1 hour',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_2',
        title: 'CSS Fundamentals',
        description: 'Style your web pages with CSS for beautiful and responsive designs.',
        content: `CSS (Cascading Style Sheets) is used to style and lay out web pages — for example, to alter the font, color, size, and spacing of your content, split it into multiple columns, or add animations and other decorative features.
        
        Key concepts:
        - Selectors: Patterns that select the HTML elements you want to style (e.g., 'p' selects all <p> elements, '.my-class' selects elements with class="my-class", '#my-id' selects the element with id="my-id").
        - Properties: The stylistic aspects you want to change (e.g., color, font-size, margin, padding, background-color).
        - Values: The specific settings for those properties (e.g., color: blue;, font-size: 16px;).
        - Box Model: Describes how elements are rendered as rectangular boxes. Each box has:
          - Content: The text, image, or other media in the element.
          - Padding: Space between the content and the border.
          - Border: A line around the padding and content.
          - Margin: Space outside the border, separating it from other elements.
        - Cascade and Specificity: CSS rules "cascade" down, and more specific selectors override less specific ones.

        Example of CSS:
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
        }
        
        h1 {
          color: navy;
          text-align: center;
        }

        p {
          color: #333333; /* Dark gray */
          font-size: 16px;
          margin-bottom: 1em; /* 1 times the current font size */
        }

        .highlight {
          background-color: yellow;
          font-weight: bold;
        }

        #main-image {
          border: 2px solid steelblue;
          border-radius: 8px;
        }

        You can include CSS in three ways:
        1. Inline: Using the 'style' attribute directly in HTML tags (less recommended for larger projects).
           <p style="color: red;">This text is red.</p>
        2. Internal: Using <style> tags within the <head> section of an HTML document.
        3. External: Linking to a separate .css file (most common and recommended method).
           <link rel="stylesheet" href="styles.css">

        Practice styling the HTML page you created in the previous module. Change colors, fonts, spacing, and try to apply styles using classes and IDs. Explore the box model by adding padding and margins.`,
        prerequisites: ['module1_1'],
        estimatedTime: '1.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_3',
        title: 'JavaScript Essentials',
        description: 'Add interactivity to your websites with JavaScript, the programming language of the web.',
        content: `JavaScript is a versatile and powerful programming language that enables interactive web pages. It can update and change both HTML and CSS, calculate, manipulate and validate data.
        
        Key concepts:
        - Variables: Containers for storing data values (e.g., let name = "Alice"; const age = 30;).
        - Data Types: Primitives (String, Number, Boolean, Null, Undefined, Symbol, BigInt) and Objects.
        - Operators: Arithmetic (+, -, *, /), Assignment (=), Comparison (==, ===, >, <), Logical (&&, ||, !).
        - Functions: Reusable blocks of code designed to perform a particular task.
        - Conditional Statements: Perform different actions based on different conditions (if, else if, else, switch).
        - Loops: Execute a block of code a number of times (for, while, do...while).
        - DOM Manipulation: JavaScript can access and modify the Document Object Model (the structure of an HTML page). This allows you to change HTML content, attributes, and CSS styles dynamically.
          - document.getElementById('someId')
          - document.querySelector('.someClass')
          - element.innerHTML = 'New content';
          - element.style.color = 'red';
        - Events: Actions that happen in the browser, such as a user clicking a button, a page finishing loading, or a mouse moving over an element. JavaScript can "listen" for these events and execute code in response.
          - element.addEventListener('click', function() { /* code to run on click */ });

        Example of JavaScript:
        // Get a button element by its ID
        const myButton = document.getElementById("myButton");
        const messageParagraph = document.getElementById("message");

        // Add an event listener to the button
        myButton.addEventListener("click", function() {
          messageParagraph.textContent = "Hello, JavaScript!";
          messageParagraph.style.color = "green";
        });

        To include JavaScript in your HTML:
        1. Internal: Using <script> tags, usually placed just before the closing </body> tag.
           <script>
             // Your JavaScript code here
           </script>
        2. External: Linking to a separate .js file (recommended for larger scripts).
           <script src="script.js"></script>

        Practice adding a button to your HTML page that, when clicked, changes the text of a paragraph or the color of a heading using JavaScript DOM manipulation. Explore creating variables and simple functions.`,
        videoUrl: 'https://www.youtube.com/embed/W6NZfCO5sik', // Example video
        prerequisites: ['module1_2'],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course2',
    title: 'Advanced English Grammar',
    description: 'Master complex grammar rules, refine your sentence structure, and elevate your writing skills to a professional level.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Language Arts',
    modules: [
      {
        id: 'module2_1',
        title: 'Verb Tenses Revisited',
        description: 'A comprehensive review and deep dive into simple, continuous, perfect, and perfect continuous tenses with nuanced examples.',
        content: `Understanding verb tenses is crucial for clear, precise, and effective communication in English. This module revisits tenses with a focus on their subtle uses and common pitfalls.
        
        - Simple Tenses:
          - Present Simple: Habits, general truths, scheduled future events (e.g., He walks to work. The sun rises in the east. The train leaves at 9 AM.)
          - Past Simple: Completed actions in the past (e.g., She visited Paris last year.)
          - Future Simple: Actions to be performed in the future (e.g., They will attend the conference.)

        - Continuous (Progressive) Tenses: Describe ongoing actions.
          - Present Continuous: Actions happening now or around now (e.g., I am reading a book. She is working on a new project this month.)
          - Past Continuous: Ongoing actions in the past, often interrupted by another action (e.g., He was watching TV when the phone rang.)
          - Future Continuous: Ongoing actions at a specific time in the future (e.g., This time next week, we will be flying to Italy.)

        - Perfect Tenses: Indicate actions completed relative to another point in time.
          - Present Perfect: Actions completed at an unspecified past time or actions that started in the past and continue to the present (e.g., I have seen that movie. She has lived here for ten years.)
          - Past Perfect: Actions completed before another past action (e.g., He had finished his homework before he went out to play.)
          - Future Perfect: Actions that will be completed before a specific time in the future (e.g., By next year, I will have graduated.)

        - Perfect Continuous Tenses: Emphasize the duration of an ongoing action up to a certain point.
          - Present Perfect Continuous: (e.g., They have been talking for over an hour.)
          - Past Perfect Continuous: (e.g., She had been waiting for two hours when he finally arrived.)
          - Future Perfect Continuous: (e.g., By 5 PM, I will have been working for eight straight hours.)

        Common Errors:
        - Confusing Past Simple and Present Perfect.
        - Incorrect use of 'for' and 'since' with perfect tenses.
        - Overuse of continuous tenses where simple tenses are more appropriate.

        Practice forming sentences with each tense in various contexts. Analyze texts to identify different tenses and understand their function. Pay special attention to time markers (e.g., yesterday, now, next week, already, since 2020).`,
        prerequisites: [],
        estimatedTime: '1.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module2_2',
        title: 'Clauses, Conjunctions, and Sentence Fluency',
        description: 'Learn to connect ideas effectively using different types of clauses and conjunctions to build complex and fluent sentences.',
        content: `Mastering clauses and conjunctions is key to constructing varied, sophisticated, and coherent sentences.
        
        - Clauses: Groups of words containing a subject and a verb.
          - Independent Clause (Main Clause): Expresses a complete thought and can stand alone as a sentence. (e.g., The weather was beautiful.)
          - Dependent Clause (Subordinate Clause): Does not express a complete thought and cannot stand alone. It must be attached to an independent clause. (e.g., ...because the sun was shining.)
            - Adverbial Clauses: Modify verbs, adjectives, or adverbs (e.g., *When the rain stopped*, we went for a walk.)
            - Adjectival (Relative) Clauses: Modify nouns or pronouns (e.g., The book *that I am reading* is interesting.)
            - Noun Clauses: Function as nouns (e.g., *What she said* surprised everyone.)

        - Conjunctions: Words that connect words, phrases, or clauses.
          - Coordinating Conjunctions (FANBOYS): For, And, Nor, But, Or, Yet, So. They join elements of equal grammatical rank. (e.g., He likes tea, *but* she prefers coffee.)
          - Subordinating Conjunctions: Introduce dependent clauses and show the relationship between the dependent clause and the independent clause (e.g., although, because, since, when, while, if, unless, until). (e.g., *Although* it was raining, they went to the park.)
          - Correlative Conjunctions: Pairs of conjunctions that work together (e.g., either...or, neither...nor, both...and, not only...but also). (e.g., *Not only* is he intelligent, *but also* he is kind.)
          - Conjunctive Adverbs: Adverbs that connect two independent clauses (e.g., however, therefore, moreover, consequently). They are usually preceded by a semicolon and followed by a comma. (e.g., The report was due today; *however*, I need an extension.)

        Sentence Types based on Clause Structure:
        - Simple Sentence: One independent clause.
        - Compound Sentence: Two or more independent clauses, joined by coordinating conjunctions or a semicolon.
        - Complex Sentence: One independent clause and one or more dependent clauses.
        - Compound-Complex Sentence: Two or more independent clauses and one or more dependent clauses.

        Practice identifying different types of clauses and conjunctions. Rewrite simple sentences into compound, complex, and compound-complex sentences. Focus on varying sentence structure to improve writing fluency and avoid monotony.`,
        videoUrl: 'https://www.youtube.com/embed/SOkHXn35E54', // Example video
        prerequisites: ['module2_1'],
        estimatedTime: '2 hours',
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
    // Return a deep copy to prevent direct mutation of mockUser or its nested objects
    return JSON.parse(JSON.stringify(mockUser));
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

// Ensure this is a deep copy for client-side initialization to avoid shared state issues.
export const initialMockUserForClient: User = JSON.parse(JSON.stringify(mockUser));

