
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
        description: 'Understand the structure of web pages with HTML, the backbone of all websites. Covers elements, attributes, document structure, and semantic HTML.',
        content: `HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications. It provides the fundamental structure for content on the internet. This module will guide you through the essential concepts of HTML.

        ### Lecture 1: What is HTML?
        HTML stands for **HyperText Markup Language**.
        - **HyperText** refers to links that connect web pages to one another, either within a single website or between websites.
        - **Markup Language** means that HTML uses tags to "mark up" or describe the content within a document.
        Its primary role is to structure web content so that web browsers can display it. Think of HTML as the skeleton of a webpage.

        **Basic Syntax:**
        - **Tags:** HTML tags are keywords (tag names) surrounded by angle brackets like \`<html>\`. Most tags come in pairs, like \`<p>\` and \`</p>\`. The first tag in a pair is the opening tag, the second tag is the closing tag. The closing tag is written like the opening tag, but with a forward slash (/) inserted before the tag name.
        - **Elements:** An HTML element is everything from the start tag to the end tag: \`<p>My paragraph.</p>\`. Some HTML elements have no content (called empty elements or void elements), like the \`<img>\` tag or \`<br>\` tag. These do not need a closing tag in HTML5.
        - **Attributes:** Attributes provide additional information about HTML elements and are always specified in the opening tag. Attributes usually come in name/value pairs like: \`name="value"\`. For example, an \`<a>\` tag (anchor, for links) uses the \`href\` attribute to specify the URL: \`<a href="https://www.example.com">Visit Example</a>\`.

        ### Lecture 2: HTML Document Structure
        A typical HTML document has a specific structure that browsers expect.

        \`\`\`html
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <meta name="description" content="A basic HTML example">
            <title>Page Title</title>
            <!-- Link to CSS files, other meta-information -->
        </head>
        <body>
            <!-- Visible page content goes here -->
            <h1>My First Heading</h1>
            <p>My first paragraph. This is where your main content will go.</p>
        </body>
        </html>
        \`\`\`

        - **\`<!DOCTYPE html>\`**: This declaration defines that this document is an HTML5 document. It's crucial for browsers to render the page correctly.
        - **\`<html>\`**: The root element of an HTML page. The \`lang\` attribute specifies the language of the document (e.g., "en" for English).
        - **\`<head>\`**: Contains meta-information about the HTML document. This content is not displayed on the page itself but is used by browsers and search engines.
          - **\`<meta charset="UTF-8">\`**: Specifies the character encoding for the document, UTF-8 is standard.
          - **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`**: Configures the viewport for responsive web design, ensuring the page looks good on all devices.
          - **\`<meta name="description" content="...">\`**: Provides a short description of the page, often used by search engines.
          - **\`<title>\`**: Sets the title of the HTML document, which is shown in the browser's title bar or in the page's tab.
        - **\`<body>\`**: Contains the visible page content (text, images, links, tables, etc.). There can only be one \`<body>\` element in an HTML document.

        ### Lecture 3: Common HTML Elements
        Let's explore some of the most frequently used HTML elements.

        - **Headings:** HTML headings are defined with the \`<h1>\` to \`<h6>\` tags. \`<h1>\` defines the most important heading. \`<h6>\` defines the least important heading.
          \`<h1>Main Title</h1>\`
          \`<h2>Subtitle</h2>\`
        - **Paragraphs:** HTML paragraphs are defined with the \`<p>\` tag.
          \`<p>This is a paragraph of text.</p>\`
        - **Links (Anchors):** HTML links are defined with the \`<a>\` tag. The link's destination is specified in the \`href\` attribute.
          \`<a href="https://www.example.com">Visit Example.com</a>\`
          You can also link to other pages on your own site: \`<a href="/about.html">About Us</a>\`
        - **Images:** HTML images are defined with the \`<img>\` tag. It is an empty tag (no closing tag). The \`src\` attribute specifies the path to the image, and the \`alt\` attribute provides alternative text for the image if it cannot be displayed (important for accessibility and SEO).
          \`<img src="image.jpg" alt="A descriptive caption for the image" width="300" height="200">\`
          Placeholder: \`<img src="https://placehold.co/300x200.png" alt="Placeholder image" data-ai-hint="placeholder random">\`
        - **Lists:**
          - **Unordered Lists (\`<ul>\`):** Starts with \`<ul>\` and each list item starts with the \`<li>\` tag. Items are typically marked with bullets.
            \`\`\`html
            <ul>
              <li>Coffee</li>
              <li>Tea</li>
              <li>Milk</li>
            </ul>
            \`\`\`
          - **Ordered Lists (\`<ol>\`):** Starts with \`<ul>\` and each list item starts with the \`<li>\` tag. Items are typically marked with numbers.
            \`\`\`html
            <ol>
              <li>First step</li>
              <li>Second step</li>
              <li>Third step</li>
            </ol>
            \`\`\`
        - **Line Breaks and Horizontal Rules:**
          - **\`<br>\`**: Inserts a single line break. (Empty tag)
          - **\`<hr>\`**: Defines a thematic break (e.g., a horizontal rule) in an HTML page. (Empty tag)

        ### Lecture 4: Semantic HTML
        Semantic HTML elements are those that clearly describe their meaning in a human- and machine-readable way. Using semantic tags helps search engines, screen readers, and other developers understand the structure and importance of your content.

        Common semantic elements include:
        - **\`<header>\`**: Represents a container for introductory content or a set of navigational links. Typically contains a logo, site name, main navigation.
        - **\`<nav>\`**: Defines a set of navigation links.
        - **\`<main>\`**: Specifies the main content of a document. The content inside the \`<main>\` element should be unique to the document.
        - **\`<article>\`**: Represents a self-contained composition in a document, page, application, or site, which is intended to be independently distributable or reusable (e.g., a forum post, a magazine or newspaper article, a blog entry).
        - **\`<section>\`**: Defines a section in a document, such as chapters, headers, footers, or any other sections of the document. It typically has a heading.
        - **\`<aside>\`**: Defines some content aside from the content it is placed in (like a sidebar).
        - **\`<footer>\`**: Defines a footer for a document or section. Typically contains authorship information, copyright data, contact information, sitemap.
        - **\`<figure>\` and \`<figcaption>\`**: Used to encapsulate media like an image, diagram, or code snippet, along with its caption.

        Example of semantic structure:
        \`\`\`html
        <body>
            <header>
                <h1>My Awesome Website</h1>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/blog">Blog</a></li>
                    </ul>
                </nav>
            </header>
            <main>
                <article>
                    <h2>My First Blog Post</h2>
                    <p>Content of the blog post...</p>
                </article>
                <section>
                    <h3>Related Articles</h3>
                    <p>Links to related content...</p>
                </section>
            </main>
            <aside>
                <p>Advertisements or related links.</p>
            </aside>
            <footer>
                <p>&copy; 2024 My Awesome Website</p>
            </footer>
        </body>
        </html>
        \`\`\`
        Using \`<div>\` and \`<span>\` for generic containers is still fine when no more specific semantic element is appropriate. \`<div>\` is a block-level container, while \`<span>\` is an inline container.

        ### Lecture 5: Introduction to HTML Forms
        HTML forms are used to collect user input. The \`<form>\` element is a container for different types of input elements.

        Key form elements:
        - **\`<form>\`**: The container for a form. Attributes include \`action\` (URL where form data is sent) and \`method\` (HTTP method, e.g., GET or POST).
        - **\`<label>\`**: Defines a label for an input element. Improves accessibility.
        - **\`<input>\`**: The most used form element. Can be displayed in many ways, depending on the \`type\` attribute:
          - \`type="text"\`: For single-line text input.
          - \`type="password"\`: For password input.
          - \`type="submit"\`: For a submit button.
          - \`type="radio"\`: For radio buttons (select one option).
          - \`type="checkbox"\`: For checkboxes (select zero or more options).
          - \`type="email"\`, \`type="number"\`, \`type="date"\`, etc.
        - **\`<textarea>\`**: Defines a multi-line text input area.
        - **\`<button>\`**: Defines a clickable button.
        - **\`<select>\` and \`<option>\`**: Creates a drop-down list.

        Example of a simple form:
        \`\`\`html
        <form action="/submit-form" method="post">
            <div>
                <label for="name">Name:</label>
                <input type="text" id="name" name="username" required>
            </div>
            <div>
                <label for="email">Email:</label>
                <input type="email" id="email" name="useremail" required>
            </div>
            <div>
                <label for="message">Message:</label>
                <textarea id="message" name="usermessage" rows="4" required></textarea>
            </div>
            <button type="submit">Send Message</button>
        </form>
        \`\`\`
        We'll dive deeper into forms in a later module.

        **Practice:**
        Create a simple HTML page that includes:
        1. A main heading and a subheading.
        2. Several paragraphs of text.
        3. An unordered list of your favorite hobbies.
        4. An ordered list of steps to make tea.
        5. An image (use a placeholder from placehold.co).
        6. A link to an external website.
        7. Structure your page using semantic elements like \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, and \`<footer>\`.
        8. Add a simple contact form with fields for name, email, and a message.`,
        videoUrl: 'https://www.youtube.com/embed/ok-plXXHlWw',
        prerequisites: [],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_2',
        title: 'CSS Fundamentals',
        description: 'Style your web pages with CSS for beautiful and responsive designs. Covers selectors, properties, the box model, colors, typography, and basic layout.',
        content: `CSS (Cascading Style Sheets) is used to style and lay out web pages — for example, to alter the font, color, size, and spacing of your content, split it into multiple columns, or add animations and other decorative features.

        ### Lecture 1: What is CSS and How to Include It
        CSS dictates how HTML elements should be displayed on screen, paper, or in other media. It saves a lot of work because it can control the layout of multiple web pages all at once.

        **Ways to Include CSS:**
        1.  **External CSS:** Styles are defined in an external \`.css\` file. This is the **recommended** method for most projects as it allows you to style multiple pages from one file.
            You link to the external CSS file in the \`<head>\` section of your HTML document:
            \`<link rel="stylesheet" type="text/css" href="styles.css">\`
        2.  **Internal CSS (Embedded):** Styles are defined within a \`<style>\` element, also in the \`<head>\` section of the HTML document. This is useful for single pages or specific styles unique to one page.
            \`\`\`html
            <head>
                <style>
                    body { background-color: lightblue; }
                    h1 { color: navy; }
                </style>
            </head>
            \`\`\`
        3.  **Inline CSS:** Styles are applied directly to individual HTML elements using the \`style\` attribute. This method is generally discouraged because it mixes content with presentation and makes maintenance harder. It should be used sparingly, for example, for very specific dynamic styling.
            \`<h1 style="color:blue; text-align:center;">This is a Blue, Centered Heading</h1>\`

        **Cascade and Specificity:**
        - **Cascade:** CSS rules "cascade" down from more general to more specific. If multiple rules apply to the same element, the browser follows a set of rules to determine which one takes precedence.
        - **Specificity:** This is how browsers decide which CSS rule applies if multiple rules point to the same element and set the same property. More specific selectors override less specific ones. For example, an ID selector (\`#myId\`) is more specific than a class selector (\`.myClass\`), which is more specific than a type selector (\`p\`). Inline styles have the highest specificity.

        ### Lecture 2: CSS Syntax and Selectors
        A CSS rule consists of a selector and a declaration block.
        - **Selector:** Points to the HTML element(s) you want to style.
        - **Declaration Block:** Contains one or more declarations separated by semicolons. Each declaration includes a CSS property name and a value, separated by a colon.
        \`\`\`css
        /* Selector: h1 */
        h1 {
          /* Declaration 1: property 'color', value 'blue' */
          color: blue;
          /* Declaration 2: property 'font-size', value '12px' */
          font-size: 12px;
        }
        \`\`\`

        **Common CSS Selectors:**
        - **Type Selector (Element Selector):** Selects all elements of a given type.
          \`p { color: gray; }\` (Selects all \`<p>\` elements)
        - **Class Selector:** Selects all elements with a specific class attribute. Preceded by a period (\`.\`).
          \`.highlight { background-color: yellow; }\` (Selects all elements with \`class="highlight"\`)
        - **ID Selector:** Selects a single element with a specific id attribute. Preceded by a hash (\`#\`). IDs must be unique per page.
          \`#main-logo { border: 1px solid black; }\` (Selects the element with \`id="main-logo"\`)
        - **Attribute Selector:** Selects elements based on the presence or value of an attribute.
          \`input[type="text"] { width: 200px; }\` (Selects \`<input>\` elements with \`type="text"\`)
        - **Universal Selector (\`*\`):** Selects all HTML elements. Use with caution.
          \`* { margin: 0; padding: 0; }\` (A common reset)
        - **Grouping Selectors:** Apply the same styles to multiple selectors by separating them with commas.
          \`h1, h2, h3 { font-family: Arial; }\`
        - **Descendant Selector (space):** Selects elements that are descendants of a specified element.
          \`article p { line-height: 1.5; }\` (Selects all \`<p>\` elements inside an \`<article>\` element)
        - **Child Selector (\`>\`):** Selects elements that are direct children of a specified element.
          \`ul > li { list-style-type: circle; }\` (Selects \`<li>\` elements that are direct children of a \`<ul>\`)
        - **Pseudo-classes:** Specify a special state of the selected element(s) (e.g., \`:hover\`, \`:focus\`, \`:first-child\`).
          \`a:hover { color: red; }\` (Changes link color when hovered)
        - **Pseudo-elements:** Style specified parts of an element (e.g., \`::before\`, \`::after\`, \`::first-letter\`).
          \`p::first-letter { font-size: 2em; }\` (Makes the first letter of paragraphs larger)

        ### Lecture 3: The CSS Box Model
        Every HTML element can be considered as a box. The CSS box model describes how these boxes are rendered and how they relate to each other. It consists of:
        - **Content:** The actual content of the box, where text and images appear.
        - **Padding:** An area around the content, inside the border. It's transparent.
          \`padding: 10px;\` (all four sides)
          \`padding: 10px 20px;\` (top/bottom, left/right)
          \`padding: 10px 20px 5px 15px;\` (top, right, bottom, left)
          \`padding-top: 5px;\`
        - **Border:** A border that goes around the padding and content.
          \`border: 1px solid black;\` (width, style, color)
          \`border-width: 2px;\`
          \`border-style: dotted;\`
          \`border-color: green;\`
          \`border-radius: 5px;\` (for rounded corners)
        - **Margin:** An area outside the border. It clears an area around the element and is transparent. It separates the element from other elements.
          \`margin: 15px;\`
          \`margin-bottom: 20px;\`
          Margins can "collapse" when two vertical margins meet.

        **\`box-sizing\` Property:**
        By default, the \`width\` and \`height\` properties apply to the content area only. Padding and borders are added *outside* this width/height.
        - **\`box-sizing: content-box;\`** (default)
        - **\`box-sizing: border-box;\`**: This is often preferred. It tells the browser to account for any border and padding in the values you specify for an element's width and height. If you set an element's width to 100 pixels, that 100 pixels will include any border or padding you added, and the content box will shrink to absorb that extra width.
        A common practice is to apply this globally:
        \`\`\`css
        *, *::before, *::after {
          box-sizing: border-box;
        }
        \`\`\`

        ### Lecture 4: Colors and Backgrounds
        CSS provides various ways to define colors and control backgrounds.

        **Colors:**
        The \`color\` property is used to set the color of text.
        - **Named Colors:** \`red\`, \`blue\`, \`green\`, \`lightgray\`, etc. (about 140 standard names)
        - **RGB/RGBA:** Red, Green, Blue values. \`rgb(255, 0, 0)\` (red). \`rgba(255, 0, 0, 0.5)\` (red with 50% opacity). Values range from 0 to 255.
        - **HEX:** Hexadecimal color codes. \`#FF0000\` (red), \`#00FF00\` (green), \`#F0F0F0\` (light gray). Short form \`#F00\` is also possible.
        - **HSL/HSLA:** Hue, Saturation, Lightness. \`hsl(0, 100%, 50%)\` (red). \`hsla(0, 100%, 50%, 0.5)\` (red with 50% opacity). Hue is 0-360, Sat/Light are percentages.

        **Backgrounds:**
        - **\`background-color\`**: Sets the background color of an element.
          \`body { background-color: #f0f8ff; }\`
        - **\`background-image\`**: Sets one or more background images for an element.
          \`div { background-image: url("paper.gif"); }\`
        - **\`background-repeat\`**: Sets if/how a background image will be repeated.
          \`background-repeat: no-repeat; \` (common values: \`repeat\`, \`repeat-x\`, \`repeat-y\`, \`no-repeat\`)
        - **\`background-position\`**: Sets the starting position of a background image.
          \`background-position: center top;\`
        - **\`background-attachment\`**: Sets whether a background image scrolls with the rest of the page, or is fixed.
          \`background-attachment: fixed;\`
        - **\`background-size\`**: Specifies the size of the background images.
          \`background-size: cover;\` (scales to cover the entire container)
          \`background-size: contain;\` (scales to fit within the container)
          \`background-size: 50% 100%;\` (width height)
        - **Shorthand \`background\` property:**
          \`div { background: lightblue url("image.png") no-repeat center center / cover fixed; }\`

        ### Lecture 5: Typography
        Styling text effectively is crucial for web design.
        - **\`font-family\`**: Specifies the font for an element. Provide a list of fallback fonts (font stack).
          \`p { font-family: Arial, Helvetica, sans-serif; }\`
          \`h1 { font-family: "Times New Roman", Times, serif; }\`
        - **\`font-size\`**: Sets the size of the font.
          Units: \`px\` (pixels), \`em\` (relative to parent's font size), \`rem\` (relative to root element's font size), \`%\` (percentage), \`vw/vh\` (viewport width/height).
          \`p { font-size: 16px; }\`
          \`h1 { font-size: 2.5rem; }\`
        - **\`font-weight\`**: Sets how thick or thin characters in text should be displayed.
          \`font-weight: bold;\`
          \`font-weight: normal;\`
          Numeric values: \`100\`, \`400\` (normal), \`700\` (bold), \`900\`.
        - **\`font-style\`**: Specifies the font style for a text.
          \`font-style: italic;\`
          \`font-style: oblique;\`
        - **\`text-align\`**: Specifies the horizontal alignment of text in an element.
          \`text-align: left;\` (default for LTR languages)
          \`text-align: right;\`
          \`text-align: center;\`
          \`text-align: justify;\`
        - **\`line-height\`**: Specifies the height of a line box. Often used to set the distance between lines of text.
          \`p { line-height: 1.6; }\` (1.6 times the font size, unitless is preferred)
          \`p { line-height: 24px; }\`
        - **\`text-decoration\`**: Specifies the decoration added to text (e.g., underline, overline, line-through).
          \`a { text-decoration: none; }\` (to remove underline from links)
        - **\`text-transform\`**: Controls the capitalization of text.
          \`text-transform: uppercase;\`
          \`text-transform: lowercase;\`
          \`text-transform: capitalize;\`
        - **\`letter-spacing\` and \`word-spacing\`**: Adjusts space between characters or words.

        ### Lecture 6: Basic CSS Layout - The Display Property
        The \`display\` property is one of the most important CSS properties for controlling layout. Every HTML element has a default display value.
        - **\`display: block;\`**: Takes up the full width available, with a new line before and after. Examples: \`<div>\`, \`<h1>\`-\`<h6>\`, \`<p>\`, \`<form>\`, \`<ul>\`, \`<li>\`.
        - **\`display: inline;\`**: Takes up only as much width as necessary and does not start on a new line. Height and width properties have no effect. Examples: \`<span>\`, \`<a>\`, \`<img>\`.
        - **\`display: inline-block;\`**: Formatted as an inline element, but you can apply height and width values. Does not add a line-break after the element.
        - **\`display: none;\`**: The element is completely removed from the page layout. It will not be visible and will not take up any space.
        - **Other values:** \`flex\`, \`grid\`, \`table\` (more advanced, covered later).

        The **\`position\`** property specifies the type of positioning method used for an element.
        - **\`static\`**: Default value. Elements render in order, as they appear in the document flow.
        - **\`relative\`**: Positioned relative to its normal position. Setting \`top\`, \`right\`, \`bottom\`, \`left\` will cause it to be adjusted away from its normal position. Other content will not be adjusted to fit into any gap left by the element.
        - **\`absolute\`**: Positioned relative to the nearest positioned ancestor (instead of positioned relative to the viewport, like fixed). If an absolute-positioned element has no positioned ancestors, it uses the document body.
        - **\`fixed\`**: Positioned relative to the viewport, which means it always stays in the same place even if the page is scrolled.
        - **\`sticky\`**: Positioned based on the user's scroll position. A sticky element toggles between \`relative\` and \`fixed\`, depending on the scroll position.

        **Practice:**
        1. Create an external CSS file (\`styles.css\`) and link it to your HTML page from the previous module.
        2. Use type, class, and ID selectors to style different elements on your page.
        3. Experiment with the box model: add padding, borders, and margins to various elements. Try using \`box-sizing: border-box;\`.
        4. Change the background color of the page and specific sections. Add a background image to one element.
        5. Style your text: change fonts, sizes, weights, and colors for headings and paragraphs.
        6. Use the \`display\` property to change how elements like links or list items are laid out. Try arranging a few \`div\` elements side-by-side using \`inline-block\`.
        7. Experiment with the \`:hover\` pseudo-class on links or buttons.`,
        videoUrl: 'https://www.youtube.com/embed/yfoY53QXEnI', // Example video for CSS
        prerequisites: ['module1_1'],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module1_3',
        title: 'JavaScript Essentials',
        description: 'Add interactivity to your websites with JavaScript, the programming language of the web. Covers variables, data types, operators, control flow, functions, DOM manipulation, and events.',
        content: `JavaScript is a versatile and powerful programming language that enables interactive web pages. It can update and change both HTML and CSS, calculate, manipulate, and validate data.

        ### Lecture 1: Introduction to JavaScript
        - **What is JavaScript?** A scripting language primarily used for front-end web development to create dynamic and interactive content. It can also be used for back-end development (Node.js) and mobile apps.
        - **Role in Web Development:**
          - HTML: Defines the structure and content.
          - CSS: Specifies the presentation and styling.
          - JavaScript: Adds behavior and interactivity.
        - **Adding JavaScript to a Page:**
          1.  **Internal JavaScript:** Using \`<script>\` tags within the HTML document, usually placed just before the closing \`</body>\` tag to ensure HTML is loaded before the script tries to manipulate it.
              \`\`\`html
              <script>
                  // JavaScript code goes here
                  console.log("Hello from internal JavaScript!");
              </script>
              \`\`\`
          2.  **External JavaScript:** Linking to a separate \`.js\` file. This is the **recommended** method for better organization and reusability.
              \`<script src="script.js"></script>\`
              (Place this also before \`</body>\`)
        - **The Console:** Your browser's developer console is an essential tool for debugging JavaScript. Use \`console.log()\` to print messages or variable values.

        ### Lecture 2: Variables and Data Types
        - **Variables:** Containers for storing data values. In JavaScript, you can declare variables using \`var\`, \`let\`, or \`const\`.
          - **\`var\`**: Older way to declare variables. Has function scope or global scope. Can be re-declared and updated. (Generally, avoid using \`var\` in modern JavaScript).
          - **\`let\`**: Introduced in ES6. Has block scope (\`{}\`). Can be updated but not re-declared within the same scope.
            \`let age = 30;\`
            \`age = 31;\`
          - **\`const\`**: Also block-scoped. Variables declared with \`const\` cannot be re-assigned (they are constant). Must be initialized at declaration.
            \`const PI = 3.14159;\`
        - **Data Types:**
          - **Primitive Types:**
            - **String:** Textual data (e.g., \`"Hello"\`, \`'World'\`).
            - **Number:** Numeric data (e.g., \`25\`, \`3.14\`, \`NaN\`, \`Infinity\`).
            - **Boolean:** Logical values, either \`true\` or \`false\`.
            - **Null:** Represents the intentional absence of any object value.
            - **Undefined:** Indicates that a variable has been declared but not yet assigned a value.
            - **Symbol (ES6):** Unique and immutable primitive value.
            - **BigInt (ES2020):** For integers larger than the Number type can handle.
          - **Non-Primitive Type (Reference Type):**
            - **Object:** A collection of key-value pairs (e.g., \`{ name: "Alice", age: 30 }\`). Arrays and Functions are also types of objects in JavaScript.
        - **Type Coercion:** JavaScript is dynamically typed, meaning you don't have to declare the type of a variable. It can also automatically convert types (e.g., string to number) in certain operations, which can sometimes lead to unexpected results.

        ### Lecture 3: Operators
        Operators are special symbols used to perform operations on operands (values and variables).
        - **Arithmetic Operators:** \`+\` (addition), \`-\` (subtraction), \`*\` (multiplication), \`/\` (division), \`%\` (modulus - remainder), \`**\` (exponentiation - ES7).
          \`let sum = 10 + 5; // 15\`
        - **Assignment Operators:** \`=\` (assign), \`+=\` (add and assign), \`-=\`, \`*=\`, \`/=\`.
          \`let x = 10; x += 5; // x is now 15\`
        - **Comparison Operators:** Used in logical statements to determine equality or difference.
          - \`==\` (loose equality - compares values after type coercion)
          - \`=== \` (strict equality - compares values and types, no coercion - **preferred**)
          - \`!=\` (loose inequality)
          - \`!==\` (strict inequality - **preferred**)
          - \`>\` (greater than), \`<\` (less than), \`>=\` (greater than or equal), \`<=\` (less than or equal)
        - **Logical Operators:**
          - \`&&\` (logical AND): \`(condition1 && condition2)\` is true if both are true.
          - \`||\` (logical OR): \`(condition1 || condition2)\` is true if at least one is true.
          - \`!\` (logical NOT): \`!condition\` inverts the boolean value.
        - **String Concatenation:** The \`+\` operator can also be used to concatenate (join) strings.
          \`let greeting = "Hello" + " " + "World"; // "Hello World"\`
        - **Unary Operators:** \`++\` (increment), \`--\` (decrement), \`typeof\` (returns the type of a variable).

        ### Lecture 4: Control Flow
        Control flow statements allow you to control the execution path of your code.
        - **Conditional Statements:**
          - **\`if\` statement:** Executes a block of code if a specified condition is true.
            \`\`\`javascript
            let hour = 14;
            if (hour < 18) {
              console.log("Good day");
            }
            \`\`\`
          - **\`else\` statement:** Executes a block of code if the same condition is false.
            \`\`\`javascript
            if (hour < 18) {
              console.log("Good day");
            } else {
              console.log("Good evening");
            }
            \`\`\`
          - **\`else if\` statement:** Specifies a new condition to test, if the first condition is false.
            \`\`\`javascript
            if (hour < 12) {
              console.log("Good morning");
            } else if (hour < 18) {
              console.log("Good day");
            } else {
              console.log("Good evening");
            }
            \`\`\`
          - **\`switch\` statement:** Selects one of many code blocks to be executed.
            \`\`\`javascript
            let day = new Date().getDay(); // Sunday = 0, Monday = 1, ...
            switch (day) {
              case 6: console.log("Today is Saturday"); break;
              case 0: console.log("Today is Sunday"); break;
              default: console.log("Looking forward to the Weekend");
            }
            \`\`\`
        - **Loops:** Used to execute a block of code repeatedly.
          - **\`for\` loop:** Loops through a block of code a number of times.
            \`for (let i = 0; i < 5; i++) { console.log("Number is " + i); }\`
          - **\`while\` loop:** Loops through a block of code while a specified condition is true.
            \`let i = 0; while (i < 5) { console.log("Number is " + i); i++; }\`
          - **\`do...while\` loop:** Similar to while, but the code block is executed once before the condition is tested.
            \`let i = 0; do { console.log("Number is " + i); i++; } while (i < 0); // Runs once\`
          - **\`for...in\` loop:** Loops through the properties of an object.
          - **\`for...of\` loop (ES6):** Loops through the values of an iterable object (like Arrays, Strings).

        ### Lecture 5: Functions
        Functions are reusable blocks of code designed to perform a particular task.
        - **Function Declaration:**
          \`\`\`javascript
          function greet(name) {
            return "Hello, " + name + "!";
          }
          let message = greet("Alice"); // "Hello, Alice!"
          \`\`\`
        - **Function Expression:** A function can also be defined using an expression.
          \`\`\`javascript
          const greet = function(name) {
            return "Hello, " + name + "!";
          };
          \`\`\`
        - **Arrow Functions (ES6):** A more concise syntax for writing function expressions.
          \`\`\`javascript
          const add = (a, b) => a + b;
          const greet = name => "Hello, " + name + "!"; // Single parameter, no parentheses needed
          const logMessage = () => console.log("Logged!"); // No parameters
          const complexFunction = (a, b) => { // Multi-line arrow function needs curly braces and return
            let result = a + b;
            return result;
          };
          \`\`\`
        - **Parameters and Arguments:** Parameters are names listed in the function definition. Arguments are the real values passed to (and received by) the function.
        - **Return Values:** Functions can return a value using the \`return\` statement. If no \`return\` statement is used (or \`return\` without a value), the function returns \`undefined\`.
        - **Scope:** Variables defined inside a function are not accessible (visible) from outside the function (local scope).

        ### Lecture 6: Introduction to the DOM
        The **Document Object Model (DOM)** is a programming interface for HTML and XML documents. It represents the page so that programs can change the document structure, style, and content. The DOM represents the document as a tree of objects (nodes).
        - **The Document Object:** The \`document\` object is the entry point to the DOM. It represents the entire HTML document.
        - **Selecting Elements:**
          - **\`document.getElementById('someId')\`**: Selects an element by its unique ID. Returns a single element object or \`null\`.
          - **\`document.getElementsByTagName('p')\`**: Selects all elements with the specified tag name. Returns an HTMLCollection (array-like).
          - **\`document.getElementsByClassName('someClass')\`**: Selects all elements with the specified class name. Returns an HTMLCollection.
          - **\`document.querySelector('selector')\`**: Selects the *first* element that matches a specified CSS selector(s). Very powerful.
            \`document.querySelector('#myId')\`
            \`document.querySelector('.myClass')\`
            \`document.querySelector('article h2')\`
          - **\`document.querySelectorAll('selector')\`**: Selects *all* elements that match a specified CSS selector(s). Returns a NodeList (array-like).

        ### Lecture 7: Manipulating the DOM
        Once you select an element, you can change its content, style, and attributes.
        - **Changing Content:**
          - **\`element.innerHTML\`**: Gets or sets the HTML content (inner HTML) of an element. Can be risky if setting content from untrusted sources (XSS).
          - **\`element.textContent\`**: Gets or sets the text content of an element and all its descendants. Safer for plain text.
          - **\`element.innerText\`**: Similar to \`textContent\`, but considers CSS styling (e.g., doesn't include text from hidden elements).
        - **Changing Attributes:**
          - **\`element.attribute = value\`**: e.g., \`imgElement.src = "newimage.jpg";\`
          - **\`element.getAttribute('attributeName')\`**
          - **\`element.setAttribute('attributeName', 'newValue')\`**
          - **\`element.removeAttribute('attributeName')\`**
        - **Changing Styles:**
          - **\`element.style.property = value\`**: e.g., \`pElement.style.color = "red";\`, \`divElement.style.fontSize = "20px";\` (CSS properties with hyphens like \`font-size\` become camelCase like \`fontSize\` in JS).
        - **Changing Classes:**
          - **\`element.className\`**: Gets or sets the entire string of class names.
          - **\`element.classList\`**: A more convenient way to manipulate classes.
            - \`element.classList.add('newClass')\`
            - \`element.classList.remove('oldClass')\`
            - \`element.classList.toggle('active')\`
            - \`element.classList.contains('someClass')\`
        - **Creating and Adding Elements:**
          - **\`document.createElement('tagName')\`**: e.g., \`let newDiv = document.createElement('div');\`
          - **\`parentNode.appendChild(childNode)\`**: Adds \`childNode\` as the last child of \`parentNode\`.
          - **\`parentNode.insertBefore(newNode, referenceNode)\`**: Inserts \`newNode\` before \`referenceNode\`.
        - **Removing Elements:**
          - **\`childNode.remove()\`** (modern)
          - **\`parentNode.removeChild(childNode)\`** (older)

        ### Lecture 8: Events and Event Handling
        Events are actions that happen in the browser, such as a user clicking a button, a page finishing loading, or a mouse moving over an element. JavaScript can "listen" for these events and execute code in response (event handling).
        - **Common Events:**
          - Mouse events: \`click\`, \`dblclick\`, \`mousedown\`, \`mouseup\`, \`mouseover\`, \`mouseout\`, \`mousemove\`.
          - Keyboard events: \`keydown\`, \`keyup\`, \`keypress\`.
          - Form events: \`submit\`, \`focus\`, \`blur\`, \`change\` (for input fields).
          - Window/Document events: \`load\` (page finished loading), \`resize\`, \`scroll\`.
        - **Event Handling:**
          1.  **Inline Event Handlers (Discouraged):**
              \`<button onclick="alert('Button clicked!')">Click Me</button>\`
          2.  **DOM Property Event Handlers:**
              \`\`\`javascript
              const myButton = document.getElementById('myBtn');
              myButton.onclick = function() {
                  alert('Button clicked via DOM property!');
              };
              \`\`\`
              (Note: You can only assign one function per event this way).
          3.  **\`addEventListener()\` (Recommended):** Allows you to attach multiple event handlers to an element.
              \`\`\`javascript
              const myButton = document.getElementById('myBtn');
              function handleClick() {
                  console.log('Button was clicked!');
              }
              function anotherHandler() {
                  console.log('This also runs on click!');
              }
              myButton.addEventListener('click', handleClick);
              myButton.addEventListener('click', anotherHandler);
              \`\`\`
              To remove an event listener: \`myButton.removeEventListener('click', handleClick);\` (requires the function to be named or stored in a variable).
        - **The Event Object:** When an event occurs, an event object is created and passed as an argument to the event handler function. This object contains information about the event (e.g., mouse coordinates for a mouse event, key pressed for a keyboard event, the element that triggered the event via \`event.target\`).
          \`\`\`javascript
          myButton.addEventListener('click', function(event) {
              console.log(event.type); // "click"
              console.log(event.target); // The button element
          });
          \`\`\`

        **Practice:**
        1. Create an HTML page with a button and a paragraph.
        2. Write JavaScript (in an external file) to:
           a. Select the button and the paragraph.
           b. Add an event listener to the button so that when it's clicked:
              i. The text content of the paragraph changes.
              ii. The background color of the paragraph changes.
           c. Create a new \`<h2>\` element, set its text content, and append it to the body of the document when the button is clicked.
        3. Experiment with different event types like \`mouseover\` on an image or \`keydown\` in an input field.`,
        videoUrl: 'https://www.youtube.com/embed/W6NZfCO5sik',
        prerequisites: ['module1_2'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course2',
    title: 'Advanced English Grammar',
    description: 'Master complex grammar rules, refine your sentence structure, and elevate your writing skills to a professional level. Explores verb tenses, clauses, conjunctions, and achieving sentence fluency.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Language Arts',
    modules: [
      {
        id: 'module2_1',
        title: 'Verb Tenses Revisited',
        description: 'A comprehensive review and deep dive into simple, continuous, perfect, and perfect continuous tenses with nuanced examples and common pitfalls.',
        content: `Understanding verb tenses is crucial for clear, precise, and effective communication in English. This module revisits tenses with a focus on their subtle uses and common pitfalls, moving beyond basic definitions to explore context and nuance.

        ### Lecture 1: Review of Simple Tenses
        Simple tenses describe actions or states without specific emphasis on their completion, duration, or relation to other points in time beyond the primary reference (present, past, future).

        - **Present Simple:**
          - **Habits and Routines:** *She **drinks** coffee every morning.*
          - **General Truths and Facts:** *The Earth **revolves** around the Sun.*
          - **Scheduled Future Events (often with timetables):** *The conference **starts** at 9 AM tomorrow.*
          - **Narrative Present (for storytelling, jokes, summaries):** *So, this man **walks** into a shop...*
          - **Headlines:** *Stock Market **Falls** Sharply.*
        - **Past Simple:**
          - **Completed Actions in the Past (specific time often stated or implied):** *They **visited** Rome last summer. He **wrote** the letter yesterday.*
          - **Series of Completed Actions in the Past:** *She **woke up**, **had** breakfast, and **went** to work.*
          - **Past Habits (often with 'used to' or 'would'):** *We **played** in that park as children. (or We used to play...)*
        - **Future Simple (will/shall):**
          - **Predictions or Assumptions about the Future:** *It **will rain** later.*
          - **Spontaneous Decisions made at the Moment of Speaking:** *A: The phone is ringing. B: I'**ll get** it.*
          - **Promises, Offers, Requests, Threats:** *I **will help** you. **Will** you open the window?*
          - **Formal Future (shall with I/we):** *We **shall overcome** this challenge.*
        Common Mistake: Using Present Simple for actions happening right now (use Present Continuous instead, e.g., *I am reading* not *I read* for current action).

        ### Lecture 2: Review of Continuous (Progressive) Tenses
        Continuous tenses describe actions that are, were, or will be in progress at a certain time. They emphasize the duration or ongoing nature of an action.

        - **Present Continuous (am/is/are + -ing):**
          - **Actions Happening at the Moment of Speaking:** *She **is talking** on the phone right now.*
          - **Temporary Actions Happening Around the Present Time (but not necessarily at this exact second):** *He **is learning** French this year.*
          - **Future Arrangements (often personal and fixed):** *We **are meeting** Tom for dinner tonight.*
          - **Changing or Developing Situations:** *The climate **is getting** warmer.*
          - **Repeated Actions with 'always', 'constantly' (often expressing annoyance):** *You **are always losing** your keys!*
        - **Past Continuous (was/were + -ing):**
          - **Ongoing Action in the Past Interrupted by Another Action:** *I **was watching** TV when the power went out.*
          - **Two or More Actions Happening Simultaneously in the Past:** *While I **was cooking**, he **was setting** the table.*
          - **Background Information in a Story:** *The sun **was shining**, and birds **were singing**.*
          - **Temporary Action in the Past:** *They **were living** in London for a few months last year.*
        - **Future Continuous (will be + -ing):**
          - **Action in Progress at a Specific Time in the Future:** *This time tomorrow, I **will be relaxing** on the beach.*
          - **Actions that are Part of a Normal Course of Events (not a deliberate plan):** *I **will be seeing** her at the meeting anyway.*
          - **Polite Inquiries about Future Plans:** ***Will** you **be using** the car tonight?*
        **Stative Verbs:** Verbs describing states rather than actions (e.g., know, believe, love, hate, own, seem, understand) are generally *not* used in continuous tenses.
        *Incorrect: I am knowing the answer. Correct: I know the answer.*

        ### Lecture 3: Present Perfect vs. Past Simple - A Deep Dive
        This is a common area of confusion.
        - **Past Simple:** Used for actions completed at a **specific, finished time in the past**. The time is either stated or clearly implied. The focus is on *when* the action happened.
          *I **saw** that movie **last week**.*
          *Shakespeare **wrote** Hamlet.* (The time period of Shakespeare's life is finished).
        - **Present Perfect (have/has + past participle):** Used for actions related to the **present time**.
          - **Actions completed at an unspecified time in the past, where the result is important now:** *I **have lost** my keys.* (Result: I can't get in now).
          - **Actions that started in the past and continue up to the present (often with 'for' or 'since'):** *She **has lived** here **for ten years**.* (She still lives here).
          - **Experiences in one's lifetime (up to now):** ***Have** you ever **been** to Japan?*
          - **Actions that happened recently (often with 'just', 'already', 'yet'):** *He **has just finished** his lunch.*
        **Key Difference:** Past Simple disconnects the action from the present. Present Perfect connects the past action to the present moment.
        Compare:
        *I **lost** my keys yesterday.* (Past Simple - specific past time, action finished)
        *I **have lost** my keys.* (Present Perfect - unspecified past time, present result)

        ### Lecture 4: Past Perfect - Sequencing Past Events
        The Past Perfect (had + past participle) is used to describe an action that happened **before another action or specific time in the past**. It helps to clarify the sequence of events.
        - **Action 1 (Past Perfect) happened before Action 2 (Past Simple):**
          *When I **arrived** (Past Simple), the train **had already left** (Past Perfect).*
          *She **told** me (Past Simple) she **had studied** French before.* (Past Perfect)
          *By the time he **was** 10 (Past Simple), he **had visited** five countries (Past Perfect).*
        If the order of events is clear from context or conjunctions like 'before' or 'after', Past Simple can sometimes be used for both actions, but Past Perfect adds precision.
        *After he **finished** his homework, he **went** out.* (Clear sequence)
        *After he **had finished** his homework, he **went** out.* (More explicit)
        **Common Mistake:** Overusing Past Perfect when Past Simple is sufficient and clearer.

        ### Lecture 5: Future Perfect and Future Continuous
        - **Future Perfect (will have + past participle):** Describes an action that will be completed **before a specific point in the future**.
          *By next December, we **will have finished** this project.*
          *She **will have graduated** by the time she turns 22.*
          Time expressions like 'by...', 'by the time...', 'in X years' time' are common.
        - **Future Continuous (will be + -ing):** Describes an action that will be **in progress at a specific point in the future**.
          *This time next week, I **will be flying** to New York.*
          *Don't call at 8 PM; I **will be having** dinner then.*
        Compare:
        *By 9 PM, I **will have watched** the movie.* (The movie will be finished)
        *At 9 PM, I **will be watching** the movie.* (The movie will be in progress)

        ### Lecture 6: Perfect Continuous Tenses
        Perfect Continuous tenses (have/has/had been + -ing) emphasize the **duration** of an action up to a certain point in time.
        - **Present Perfect Continuous (have/has been + -ing):** Action started in the past and is still continuing, or has just stopped but its results are visible. Emphasizes duration.
          *They **have been talking** for two hours.* (Still talking, or just finished)
          *My eyes are tired because I **have been reading** all day.*
        - **Past Perfect Continuous (had been + -ing):** Action was ongoing before another action or time in the past. Emphasizes duration leading up to that past point.
          *She **had been waiting** for an hour when he finally arrived.*
          *His clothes were dirty because he **had been playing** football.*
        - **Future Perfect Continuous (will have been + -ing):** Action will have been ongoing for a period of time up to a specific point in the future.
          *By next month, I **will have been working** here for five years.*
        Difference from Perfect Simple: Perfect Continuous emphasizes duration and the ongoing nature of the action, while Perfect Simple often focuses on the completion or result.

        ### Lecture 7: Advanced Usage and Common Pitfalls
        - **Using Present Simple for Future:** Common for timetables, schedules. *The film **starts** at 7:30 PM.*
        - **State (Stative) Verbs:** Verbs describing states (e.g., *know, believe, understand, own, love, hate, seem, appear, prefer*) are generally not used in continuous tenses.
          *Incorrect: I am understanding this.* *Correct: I understand this.*
          Some state verbs can be used in continuous forms if they describe a temporary behavior:
          *He **is being** very helpful today.* (temporary behavior) vs. *He **is** a helpful person.* (general characteristic)
        - **Narrative Tenses:** In storytelling, Past Simple is often the main tense, with Past Continuous for background and Past Perfect for earlier events.
        - **Conditional Sentences:** Tenses change systematically in conditional sentences (covered in a later module).
        - **Reported Speech:** Tenses often "shift back" in reported speech (covered later).

        **Practice:**
        1. Write sentences describing your daily routine (Present Simple) and what you did yesterday (Past Simple).
        2. Describe what you are doing now and what you were doing at this time yesterday (Present/Past Continuous).
        3. Write about an experience you've had (Present Perfect) and an action completed before another past action (Past Perfect).
        4. Describe something you will be doing and something you will have completed by this time next year (Future Continuous/Perfect).
        5. Analyze a short news article or story, identifying the different verb tenses used and explaining why each tense is appropriate in its context.`,
        videoUrl: 'https://www.youtube.com/embed/AEBxtn_2_bY', // Example video for English Grammar
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module2_2',
        title: 'Clauses, Conjunctions, and Sentence Fluency',
        description: 'Learn to connect ideas effectively using different types of clauses and conjunctions to build complex, varied, and fluent sentences.',
        content: `Mastering clauses and conjunctions is key to constructing varied, sophisticated, and coherent sentences. This module explores how these grammatical tools contribute to sentence fluency.

        ### Lecture 1: Understanding Clauses
        A **clause** is a group of words that contains a **subject** (who or what performs the action) and a **verb** (the action or state of being).

        - **Independent Clause (Main Clause):** Expresses a complete thought and can stand alone as a sentence.
          *Example: **The weather was beautiful.** (Subject: weather, Verb: was)*
          *Example: **She studied hard for the exam.** (Subject: She, Verb: studied)*
        - **Dependent Clause (Subordinate Clause):** Contains a subject and a verb but **does not** express a complete thought and cannot stand alone as a sentence. It must be attached to an independent clause to make sense. Dependent clauses often begin with a subordinating conjunction or a relative pronoun.
          *Example: **because the sun was shining** (Needs an independent clause like "We went to the park...")*
          *Example: **although she was tired** (Needs an independent clause like "...she finished the report.")*

        ### Lecture 2: Types of Dependent Clauses - Adverbial Clauses
        **Adverbial Clauses** function like adverbs; they modify a verb, an adjective, or another adverb in the independent clause. They answer questions like *when?, where?, why?, how?, under what conditions?*
        They are introduced by **subordinating conjunctions**.

        - **Time:** *when, whenever, while, as, since, before, after, until, as soon as*
          *Example: **When the rain stopped**, we went for a walk.*
        - **Place:** *where, wherever*
          *Example: You can sit **wherever you like**.*
        - **Reason/Cause:** *because, since, as*
          *Example: He couldn't attend the meeting **because he was ill**.*
        - **Purpose:** *so that, in order that*
          *Example: She studied diligently **so that she could pass the exam**.*
        - **Condition:** *if, unless, provided that, as long as*
          *Example: **If it rains tomorrow**, the picnic will be canceled.*
        - **Concession/Contrast:** *although, though, even though, while, whereas*
          *Example: **Although he is rich**, he is not happy.*
        - **Manner:** *as, as if, as though*
          *Example: He acted **as if he knew nothing**.*
        Punctuation: If an adverbial clause begins a sentence, it is usually followed by a comma. If it ends the sentence, a comma is often not needed.

        ### Lecture 3: Types of Dependent Clauses - Adjectival (Relative) Clauses
        **Adjectival Clauses** (also called **Relative Clauses**) function like adjectives; they modify a noun or a pronoun in the independent clause. They answer questions like *which one?, what kind?*
        They are usually introduced by **relative pronouns** (\`who\`, \`whom\`, \`whose\`, \`which\`, \`that\`) or **relative adverbs** (\`where\`, \`when\`, \`why\`).

        - **Defining (Restrictive) Relative Clauses:** Provide essential information to identify the noun they modify. They are **not** set off by commas. The relative pronoun 'that' can often be used for things (and sometimes people, informally). 'Who' is for people, 'which' for things.
          *Example: The book **that I borrowed from the library** is fascinating. (Identifies *which* book)*
          *Example: The man **who lives next door** is a doctor.*
        - **Non-Defining (Non-Restrictive) Relative Clauses:** Provide additional, non-essential information about the noun. They **are** set off by commas. 'That' cannot be used to introduce a non-defining clause.
          *Example: My brother, **who lives in London**, is visiting next week. (Additional info about "my brother")*
          *Example: The Eiffel Tower, **which is in Paris**, is a famous landmark.*

        ### Lecture 4: Types of Dependent Clauses - Noun Clauses
        **Noun Clauses** function as nouns in a sentence. They can act as the subject, direct object, indirect object, object of a preposition, or predicate nominative (complement).
        They are often introduced by words like \`that\`, \`if\`, \`whether\`, and wh-words (\`who\`, \`what\`, \`where\`, \`when\`, \`why\`, \`how\`).

        - **As Subject:** ***What she said** surprised everyone.*
        - **As Direct Object:** *I don't know **why he is late**.*
        - **As Object of a Preposition:** *Pay attention to **what the teacher is saying**.*
        - **As Predicate Nominative (after a linking verb):** *The problem is **that we don't have enough time**.*

        ### Lecture 5: Conjunctions - Connecting Ideas
        Conjunctions are the glue that holds words, phrases, and clauses together.

        - **Coordinating Conjunctions (FANBOYS):** For, And, Nor, But, Or, Yet, So. They join elements of equal grammatical rank (e.g., two independent clauses, two nouns, two verbs).
          *Example (joining independent clauses): He likes tea, **but** she prefers coffee.*
          *Example (joining nouns): We need to buy bread **and** milk.*
          When joining two independent clauses with a coordinating conjunction, use a comma before the conjunction.
        - **Subordinating Conjunctions:** Introduce dependent clauses and show the relationship between the dependent clause and the independent clause (e.g., *although, because, since, when, while, if, unless, until*).
          *Example: **Although** it was raining, they went to the park.*
        - **Correlative Conjunctions:** Pairs of conjunctions that work together to join grammatically equal elements.
          - *either...or*: You can have **either** tea **or** coffee.
          - *neither...nor*: He is **neither** rich **nor** famous.
          - *both...and*: She is **both** intelligent **and** kind.
          - *not only...but also*: He **not only** sings **but also** plays the guitar.
          - *whether...or*: I don't know **whether** he will come **or** not.
          Ensure parallel structure when using correlative conjunctions.

        ### Lecture 6: Conjunctive Adverbs
        **Conjunctive Adverbs** (also called adverbial conjunctions or transitional adverbs) are adverbs that connect two independent clauses. They show logical relationships like contrast, cause and effect, sequence, or emphasis.
        Common conjunctive adverbs: *however, therefore, moreover, consequently, furthermore, nevertheless, thus, otherwise, instead, finally*.
        Punctuation: When a conjunctive adverb connects two independent clauses, it is typically preceded by a semicolon (;) and followed by a comma (,).
        *Example: The report was due today; **however**, I need an extension.*
        *Example: She studied hard; **therefore**, she aced the exam.*

        ### Lecture 7: Building Sentence Variety and Fluency
        Using a mix of sentence structures makes writing more engaging and sophisticated.

        - **Sentence Types based on Clause Structure:**
          - **Simple Sentence:** One independent clause. *The cat slept.*
          - **Compound Sentence:** Two or more independent clauses, joined by a coordinating conjunction (with a comma), a semicolon, or a semicolon with a conjunctive adverb. *The cat slept, and the dog played.*
          - **Complex Sentence:** One independent clause and one or more dependent clauses. *The cat slept because it was tired.*
          - **Compound-Complex Sentence:** Two or more independent clauses and one or more dependent clauses. *Because it was tired, the cat slept, but the dog played outside.*
        - **Techniques for Achieving Fluency:**
          - **Vary Sentence Beginnings:** Don't start every sentence with the subject. Use introductory phrases, clauses, or adverbs.
          - **Combine Short Sentences:** Use conjunctions and different clause types to combine choppy sentences.
          - **Use Appositives:** An appositive is a noun or noun phrase that renames another noun right beside it. *My friend, **a talented artist**, won the award.*
          - **Use Participial Phrases:** A participial phrase acts as an adjective and begins with a present participle (-ing) or past participle (-ed, -en, etc.). ***Running quickly**, he caught the bus.*
          - **Use Prepositional Phrases:** To add detail and variety.

        ### Lecture 8: Punctuation with Clauses and Conjunctions
        Correct punctuation is vital for clarity.
        - **Commas:**
          - Before a coordinating conjunction joining independent clauses: *I like coffee, but she prefers tea.*
          - After an introductory dependent clause: ***When the bell rings**, class is over.*
          - To set off non-defining relative clauses: *My car, **which is red**, is parked outside.*
          - After introductory phrases or conjunctive adverbs (when they start a sentence or connect clauses with a semicolon).
        - **Semicolons:**
          - To join two closely related independent clauses without a coordinating conjunction: *The sun was setting; the sky turned orange.*
          - Before a conjunctive adverb that connects two independent clauses: *It was raining; **however**, we decided to go.*
          - To separate items in a list if the items themselves contain commas: *Attendees included Mark, from Sales; Sarah, from Marketing; and John, from HR.*
        - **Colons:**
          - To introduce a list, explanation, example, or quotation, especially after an independent clause: *You need three things: food, water, and shelter.*

        **Practice:**
        1. Identify the independent and dependent clauses in a paragraph from a book or article.
        2. Combine sets of simple sentences into compound, complex, and compound-complex sentences using various conjunctions.
        3. Rewrite sentences to include adverbial, adjectival, and noun clauses.
        4. Practice using conjunctive adverbs with correct punctuation.
        5. Analyze your own writing for sentence variety and fluency, then revise it using the techniques discussed.`,
        videoUrl: 'https://www.youtube.com/embed/SOkHXn35E54',
        prerequisites: ['module2_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course3',
    title: 'Database Management Systems',
    description: 'Explore the core concepts of database management, including relational models, SQL, normalization, and transaction management. Essential for developers and data analysts.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Computer Science',
    modules: [
      {
        id: 'module3_1',
        title: 'Introduction to Databases',
        description: 'Understand fundamental database concepts, the importance of DBMS, relational models, and an introduction to SQL.',
        content: `### Lecture 1: What is a Database?
        - Definition of data, information, database.
        - Purpose of databases: Storing, managing, and retrieving data efficiently.
        - Types of databases (Relational, NoSQL, Hierarchical, Network). Focus on Relational.
        - Advantages of using a DBMS (Data Base Management System): Data integrity, security, consistency, reduced redundancy, concurrent access.

        ### Lecture 2: Relational Model Concepts
        - Entities, Attributes, Tuples (Rows), Relations (Tables).
        - Keys: Primary Key, Foreign Key, Candidate Key, Super Key.
        - Relationships: One-to-One, One-to-Many, Many-to-Many.
        - Schema and Instance.

        ### Lecture 3: Introduction to SQL
        - What is SQL (Structured Query Language)?
        - DDL (Data Definition Language): CREATE, ALTER, DROP.
        - DML (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE.
        - DCL (Data Control Language): GRANT, REVOKE.
        - Basic SELECT statement syntax.`,
        videoUrl: 'https://www.youtube.com/embed/wR0jg0eagdU',
        prerequisites: [],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module3_2',
        title: 'Advanced SQL Queries',
        description: 'Dive deeper into SQL with complex queries, including various types of JOINs, aggregate functions, subqueries, and views.',
        content: `### Lecture 1: Filtering and Sorting Data
        - WHERE clause with various operators (AND, OR, NOT, IN, BETWEEN, LIKE).
        - ORDER BY clause (ASC, DESC).

        ### Lecture 2: Aggregate Functions
        - COUNT, SUM, AVG, MAX, MIN.
        - GROUP BY clause.
        - HAVING clause for filtering groups.

        ### Lecture 3: JOIN Operations
        - INNER JOIN, LEFT JOIN (LEFT OUTER JOIN), RIGHT JOIN (RIGHT OUTER JOIN), FULL JOIN (FULL OUTER JOIN).
        - Self JOIN.
        - Joining multiple tables.

        ### Lecture 4: Subqueries
        - Subqueries in SELECT, FROM, WHERE, HAVING clauses.
        - Correlated vs. Non-correlated subqueries.
        - EXISTS and NOT EXISTS operators.

        ### Lecture 5: Views
        - Creating and using Views.
        - Advantages of Views (Simplicity, Security).`,
        prerequisites: ['module3_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course4',
    title: 'Operating Systems Concepts',
    description: 'Learn the fundamental principles of operating systems, including process management, memory management, file systems, and concurrency.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Computer Science',
    modules: [
      {
        id: 'module4_1',
        title: 'OS Fundamentals',
        description: 'Explore the roles and types of operating systems, processes, threads, and inter-process communication.',
        content: `### Lecture 1: What is an Operating System?
        - Role of an OS: Resource manager, extended machine (providing abstractions).
        - Main functions: Process management, memory management, file system management, I/O device management, security.
        - Types of OS: Batch, Multiprogramming, Timesharing, Real-time, Distributed, Mobile.

        ### Lecture 2: Processes and Threads
        - Process concept, process states (New, Ready, Running, Waiting, Terminated).
        - Process Control Block (PCB).
        - Threads: Definition, benefits (responsiveness, resource sharing, economy, scalability).
        - User threads vs. Kernel threads. Multithreading models.

        ### Lecture 3: Inter-Process Communication (IPC)
        - Shared memory systems.
        - Message passing systems (direct and indirect communication).
        - Synchronization issues.`,
        videoUrl: 'https://www.youtube.com/embed/26QPDBe-NB8',
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module4_2',
        title: 'CPU Scheduling',
        description: 'Understand CPU scheduling algorithms, criteria for algorithm selection, and concepts like deadlocks.',
        content: `### Lecture 1: Basic Concepts
        - CPU-I/O Burst Cycle.
        - CPU Scheduler (Short-term scheduler).
        - Dispatcher.
        - Scheduling criteria: CPU utilization, throughput, turnaround time, waiting time, response time.

        ### Lecture 2: Scheduling Algorithms
        - First-Come, First-Served (FCFS).
        - Shortest-Job-First (SJF) - non-preemptive and preemptive (Shortest Remaining Time First - SRTF).
        - Priority Scheduling - non-preemptive and preemptive.
        - Round Robin (RR).
        - Multilevel Queue Scheduling.
        - Multilevel Feedback Queue Scheduling.

        ### Lecture 3: Deadlocks
        - System model, deadlock characterization (Mutual exclusion, Hold and wait, No preemption, Circular wait).
        - Methods for handling deadlocks: Prevention, Avoidance (Banker's algorithm), Detection, Recovery.`,
        prerequisites: ['module4_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course5',
    title: 'C Programming Fundamentals',
    description: 'Master the basics of the C programming language, from syntax and data types to control flow, functions, and an introduction to pointers.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Programming',
    modules: [
      {
        id: 'module5_1',
        title: 'C Basics: Syntax and Data Types',
        description: 'Get started with C programming, covering basic syntax, variables, fundamental data types, and operators.',
        content: `### Lecture 1: Introduction to C
        - History of C.
        - Characteristics: Procedural, structured, mid-level language, fast, portable.
        - Setting up the C environment (Compiler, IDE).
        - "Hello, World!" program structure.
        - Compilation and Execution process.

        ### Lecture 2: Variables, Constants, and Data Types
        - Variables: Declaration, initialization. Naming conventions.
        - Fundamental Data Types: \`int\`, \`float\`, \`double\`, \`char\`. \`void\`.
        - Type modifiers: \`short\`, \`long\`, \`signed\`, \`unsigned\`.
        - Constants: \`const\` keyword, \`#define\` preprocessor directive.
        - Input/Output: \`printf()\` for output, \`scanf()\` for input. Format specifiers.

        ### Lecture 3: Operators in C
        - Arithmetic Operators: \`+\`, \`-\`, \`*\`, \`/\`, \`%\`.
        - Relational Operators: \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\`.
        - Logical Operators: \`&&\`, \`||\`, \`!\`.
        - Bitwise Operators: \`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\`.
        - Assignment Operators: \`=\`, \`+=\`, \`-=\`, etc.
        - Increment/Decrement Operators: \`++\`, \`--\`.
        - Conditional (Ternary) Operator: \`condition ? expr1 : expr2\`.
        - \`sizeof\` operator.
        - Operator precedence and associativity.`,
        videoUrl: 'https://www.youtube.com/embed/KJgsSFOSQv0',
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module5_2',
        title: 'Control Flow and Functions',
        description: 'Learn about decision-making statements, looping constructs, and how to write modular code using functions in C.',
        content: `### Lecture 1: Decision Making (Conditional Statements)
        - \`if\` statement.
        - \`if...else\` statement.
        - Nested \`if...else\`.
        - \`else if\` ladder.
        - \`switch\` statement.

        ### Lecture 2: Looping Constructs
        - \`for\` loop.
        - \`while\` loop.
        - \`do...while\` loop.
        - \`break\` and \`continue\` statements.
        - Nested loops.

        ### Lecture 3: Functions in C
        - What is a function? Advantages of using functions.
        - Function declaration (prototype), definition, and call.
        - Function parameters (formal vs. actual).
        - Return values: \`return\` statement.
        - Call by value vs. Call by reference (using pointers, introduced later).
        - Recursion.
        - Storage Classes: \`auto\`, \`extern\`, \`static\`, \`register\`.`,
        prerequisites: ['module5_1'],
        estimatedTime: '3 hours',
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
  performanceData: { 'module1_1': 85, 'module1_2': 92 }, // Scored 85 on module1_1, 92 on module1_2
  dailyTimeSpent: { // Example data for the last 5 days
    '2024-07-15': 30, // 30 minutes on July 15th
    '2024-07-16': 45,
    '2024-07-17': 60,
    '2024-07-18': 25,
    '2024-07-19': 70,
  },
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
    dailyTimeSpent: {}, // Initialize with empty object
  };
};

// Ensure this is a deep copy for client-side initialization to avoid shared state issues.
export const initialMockUserForClient: User = JSON.parse(JSON.stringify(mockUser));
