
import type { Course, Module, User } from '@/lib/types';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';

const coursesData: Course[] = [
  {
    id: 'course1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build your first website. This course covers everything from basic syntax to building interactive components, responsive design, and web accessibility.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Programming',
    openStaxBookUrl: 'https://openstax.org/books/information-systems-business-and-beyond/pages/1-introduction',
    modules: [
      {
        id: 'module1_1',
        title: 'HTML Basics',
        description: 'Understand the structure of web pages with HTML, the backbone of all websites. Covers elements, attributes, document structure, semantic HTML, and forms.',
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
        description: 'Style your web pages with CSS for beautiful and responsive designs. Covers selectors, properties, the box model, colors, typography, and basic layout techniques.',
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
      {
        id: 'module1_4',
        title: 'Responsive Web Design',
        description: 'Learn techniques to make websites look great on all devices (desktops, tablets, and phones) using CSS media queries and flexible layouts.',
        content: `Responsive Web Design (RWD) is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes.

        ### Lecture 1: Introduction to Responsive Web Design
        - What is RWD and why is it important?
        - Core concepts: Fluid grids, flexible images, media queries.
        - Mobile-first vs. Desktop-first approaches.

        ### Lecture 2: Viewport Meta Tag
        - Understanding the viewport.
        - The role of \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`.
        - Different viewport properties and their effects.

        ### Lecture 3: Fluid Grids and Flexible Units
        - Using percentages (%) for widths instead of fixed pixels.
        - Relative units like \`em\`, \`rem\`, \`vw\`, \`vh\`.
        - Max-width for containers to prevent them from becoming too wide on large screens.

        ### Lecture 4: Flexible Images and Media
        - Making images responsive using \`max-width: 100%; height: auto;\`.
        - Using the \`<picture>\` element or \`srcset\` attribute for art direction or resolution switching.
        - Responsive video embedding techniques.

        ### Lecture 5: CSS Media Queries
        - Syntax of media queries: \`@media media-type and (condition: value) { /* CSS rules */ }\`.
        - Common media features: \`width\`, \`height\`, \`orientation\`, \`aspect-ratio\`.
        - Breakpoints: Deciding on effective breakpoints for your design.
        - Examples of applying different styles based on screen size.

        ### Lecture 6: Introduction to Flexbox
        - Basic concepts: Flex container, flex items.
        - Main axis and cross axis.
        - Key Flexbox properties: \`display: flex\`, \`flex-direction\`, \`justify-content\`, \`align-items\`, \`flex-wrap\`.
        - Creating simple flexible layouts.

        ### Lecture 7: Introduction to CSS Grid
        - Basic concepts: Grid container, grid items, grid lines, grid tracks.
        - Key Grid properties: \`display: grid\`, \`grid-template-columns\`, \`grid-template-rows\`, \`gap\`.
        - Creating basic grid-based layouts.

        ### Lecture 8: Combining Techniques for Responsive Layouts
        - Using Flexbox for component-level layout and Grid for page-level layout.
        - Practical examples of building responsive navigation, cards, and page structures.
        - Testing responsive designs using browser developer tools.

        **Practice:**
        1. Take your existing HTML page and make its layout responsive using media queries.
        2. Ensure images scale correctly on different screen sizes.
        3. Experiment with creating a flexible navigation bar that adapts to mobile screens (e.g., collapses into a hamburger menu).
        4. Build a simple photo gallery using Flexbox or Grid that rearranges its items based on screen width.`,
        prerequisites: ['module1_3'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
        videoUrl: 'https://www.youtube.com/embed/srvUrASWXJ4',
      },
      {
        id: 'module1_5',
        title: 'Introduction to Web Accessibility (A11y)',
        description: 'Learn the fundamentals of web accessibility, why it matters, and how to build websites that are usable by everyone, including people with disabilities.',
        content: `Web Accessibility (often abbreviated as A11y - "a" then 11 letters then "y") means that websites, tools, and technologies are designed and developed so that people with disabilities can use them.

        ### Lecture 1: What is Web Accessibility and Why is it Important?
        - Defining accessibility and inclusive design.
        - Types of disabilities that can affect web use (visual, auditory, motor, cognitive).
        - Benefits of accessibility: Wider audience, better SEO, improved usability for all, legal compliance.
        - Introduction to WCAG (Web Content Accessibility Guidelines).

        ### Lecture 2: Semantic HTML for Accessibility
        - Reinforcing the importance of using HTML elements for their intended purpose.
        - How screen readers and assistive technologies rely on semantic structure.
        - Proper use of headings (\`<h1>\`-\`<h6>\`), landmarks (\`<main>\`, \`<nav>\`, \`<aside>\`), lists, etc.
        - The role of \`lang\` attribute on the \`<html>\` tag.

        ### Lecture 3: Accessible Images and Media
        - Providing meaningful alternative text (\`alt\` attribute) for images.
        - When to use decorative images with empty \`alt=""\`.
        - Captions and transcripts for audio and video content.
        - Describing complex images (charts, graphs) using ARIA or surrounding text.

        ### Lecture 4: Keyboard Navigation and Focus Management
        - Ensuring all interactive elements are keyboard accessible (can be reached and operated using Tab, Enter, Spacebar, Arrow keys).
        - Logical focus order.
        - Visual focus indicators: Making it clear which element has keyboard focus.
        - Avoiding keyboard traps.

        ### Lecture 5: Accessible Forms
        - Using \`<label>\` elements correctly associated with form controls (using \`for\` and \`id\`).
        - Grouping related form controls with \`<fieldset>\` and \`<legend>\`.
        - Providing clear instructions and error messages.
        - Using ARIA attributes for more complex form interactions (e.g., \`aria-required\`, \`aria-invalid\`).

        ### Lecture 6: Color Contrast and Readability
        - Ensuring sufficient color contrast between text and background (WCAG guidelines for AA and AAA levels).
        - Tools for checking color contrast.
        - Choosing readable fonts and appropriate font sizes.
        - Providing options for users to adjust text size or theme.

        ### Lecture 7: Introduction to ARIA (Accessible Rich Internet Applications)
        - What is ARIA and when to use it (and when not to).
        - Roles, states, and properties.
        - Examples: \`role="button"\`, \`aria-label\`, \`aria-describedby\`, \`aria-expanded\`, \`aria-hidden\`.
        - Using ARIA to enhance the accessibility of custom widgets or dynamic content.
        - Rule of thumb: Use native HTML elements first; use ARIA as a supplement.

        ### Lecture 8: Testing for Accessibility
        - Manual testing techniques (keyboard navigation, screen reader testing basics).
        - Automated accessibility testing tools (e.g., axe, WAVE, Lighthouse).
        - User testing with people with disabilities.
        - Incorporating accessibility into the development workflow.

        **Practice:**
        1. Audit a simple webpage (your own or one you find) for basic accessibility issues using browser developer tools and an automated checker.
        2. Improve the accessibility of an HTML form by adding proper labels, fieldsets, and legends.
        3. Ensure all interactive elements on a page are keyboard accessible and have clear focus indicators.
        4. Check color contrast for text elements and adjust if necessary.`,
        prerequisites: ['module1_4'],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
        videoUrl: 'https://www.youtube.com/embed/3f31oufqFSM',
      },
    ],
  },
  {
    id: 'course2',
    title: 'Advanced English Grammar',
    description: 'Master complex grammar rules, refine your sentence structure, and elevate your writing skills to a professional level. Explores verb tenses, clauses, conjunctions, punctuation, and advanced stylistic choices for achieving sentence fluency and clarity.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Language Arts',
    openStaxBookUrl: 'https://openstax.org/books/writing-guide/pages/1-introduction',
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
      {
        id: 'module2_3',
        title: 'Punctuation Mastery',
        description: 'Dive deep into the rules and uses of commas, semicolons, colons, apostrophes, quotation marks, and other essential punctuation marks for clear and effective writing.',
        content: `Punctuation marks are the traffic signals of writing. They tell the reader when to pause, when to stop, and how ideas are related. Mastering punctuation is essential for clarity and professionalism.

        ### Lecture 1: The Comma (Part 1)
        - **Commas in a Series:** Use commas to separate three or more words, phrases, or clauses in a series. *We bought apples, bananas, and oranges.* (The Oxford comma before 'and' is stylistic but often recommended for clarity).
        - **Commas with Coordinating Conjunctions:** Use a comma before a coordinating conjunction (FANBOYS: for, and, nor, but, or, yet, so) that joins two independent clauses. *She wanted to go to the movies, but he preferred to stay home.*
        - **Commas After Introductory Elements:** Use a comma after an introductory word (e.g., *However,*), phrase (e.g., *In the beginning,*), or dependent clause (e.g., *When the rain stopped,*).

        ### Lecture 2: The Comma (Part 2)
        - **Commas with Nonrestrictive (Non-Defining) Elements:** Use commas to set off clauses, phrases, or words that are not essential to the meaning of the sentence. *My uncle, who lives in Canada, is a doctor.*
        - **Commas with Direct Address, Interjections, and Tag Questions:**
          - Direct Address: *John, could you please pass the salt?*
          - Interjections: *Wow, that's amazing!*
          - Tag Questions: *It's a beautiful day, isn't it?*
        - **Commas with Dates, Addresses, and Titles:**
          - Dates: *July 4, 1776, was an important day.*
          - Addresses: *Send it to 123 Main Street, Anytown, USA.*
          - Titles: *Jane Doe, Ph.D., will be speaking.*
        - **Common Comma Splices and How to Fix Them:** A comma splice occurs when two independent clauses are joined only by a comma. Fix by adding a conjunction, using a semicolon, or making them separate sentences.

        ### Lecture 3: The Semicolon and Colon
        - **Semicolon (;):**
          - To join two closely related independent clauses without a coordinating conjunction. *The presentation was excellent; the speaker was very knowledgeable.*
          - Before a conjunctive adverb (e.g., *however, therefore, moreover*) that connects two independent clauses. *He studied hard; consequently, he passed the exam.*
          - To separate items in a complex series if the items themselves contain commas. *We visited Paris, France; Rome, Italy; and London, England.*
        - **Colon (:):**
          - To introduce a list, especially after an independent clause. *You will need the following: a pen, paper, and a calculator.*
          - To introduce a quotation, explanation, or example. *He had one goal in mind: to win.*
          - To separate titles and subtitles, hours and minutes in time.

        ### Lecture 4: Apostrophes
        - **Possession:**
          - Singular nouns: Add 's. *the dog's bone, Charles's book* (or *Charles' book*)
          - Plural nouns ending in -s: Add only an apostrophe. *the students' projects, the Joneses' house*
          - Plural nouns not ending in -s: Add 's. *the children's toys, the men's department*
          - Joint possession vs. individual possession.
        - **Contractions:** To show omitted letters. *it's (it is), can't (cannot), won't (will not), they're (they are)*
        - **Common Mistakes:** *its* (possessive pronoun) vs. *it's* (contraction). *your* vs. *you're*. *their* vs. *they're* vs. *there*.

        ### Lecture 5: Quotation Marks (" " and ' ')
        - **Direct Quotations:** Enclose direct speech or quoted material in double quotation marks. *She said, "I will be there by noon."*
        - **Punctuation with Quotation Marks:** Commas and periods typically go inside closing quotation marks (American English). Question marks and exclamation points go inside if they are part of the quote, outside if they apply to the whole sentence.
        - **Quotes within Quotes:** Use single quotation marks for a quotation within a quotation. *He asked, "Did she really say, 'I quit'?"*
        - **Titles of Short Works:** Use quotation marks for titles of articles, short stories, poems, songs, chapters of books. (Longer works like books, movies, and journals are italicized).
        - **Emphasis or Sarcasm (Scare Quotes):** Use sparingly and with caution for implying doubt or a non-standard meaning.

        ### Lecture 6: Parentheses, Brackets, Dashes, and Ellipses
        - **Parentheses (()):** To enclose supplemental information, asides, or clarifications.
        - **Brackets ([]):** To insert editorial comments, clarifications, or corrections within quoted material. *She wrote, "He [Mr. Smith] was not present."*
        - **Dashes (— and –):**
          - Em Dash (—): For emphasis, an abrupt break in thought, or to set off appositives or summaries. *The answer—if there is one—is complex.*
          - En Dash (–): To indicate a range (e.g., pages 10–20, 1998–2005) or connections.
        - **Ellipses (...):** To indicate an omission of words from a quotation or a trailing off of thought.

        **Practice:**
        1. Punctuate a series of sentences using commas, semicolons, and colons correctly.
        2. Correct sentences with apostrophe errors (possessives and contractions).
        3. Punctuate direct quotations, including proper placement of other punctuation marks.
        4. Write sentences using parentheses, brackets, dashes, and ellipses for various purposes.`,
        prerequisites: ['module2_2'],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200.png',
        videoUrl: 'https://www.youtube.com/embed/mdoCM05jm38',
      },
      {
        id: 'module2_4',
        title: 'Advanced Sentence Structures and Stylistics',
        description: 'Explore techniques for crafting sophisticated sentences, including parallelism, inversion, emphasis, and various rhetorical devices to enhance style and impact.',
        content: `Beyond basic sentence construction, advanced structures and stylistic choices can elevate your writing, making it more impactful, persuasive, and engaging.

        ### Lecture 1: Parallelism
        - **Definition:** Using the same grammatical structure for two or more related words, phrases, or clauses.
        - **Importance:** Creates balance, rhythm, and clarity.
        - **Examples:**
          - Words: *She enjoys **reading, writing, and painting**.* (All -ing forms)
          - Phrases: ***To succeed in life**, you need **to work hard**, **to be persistent**, and **to stay focused**.* (All infinitive phrases)
          - Clauses: ***What you say** and **what you do** are equally important.* (Both noun clauses)
        - **Faulty Parallelism:** Recognizing and correcting sentences where parallel structure is broken.

        ### Lecture 2: Inversion
        - **Definition:** Changing the standard subject-verb-object word order, often for emphasis or stylistic effect.
        - **Common Types of Inversion:**
          - With negative adverbs at the beginning of a sentence: ***Never have I seen** such a beautiful sunset.* (Instead of *I have never seen...*)
          - In conditional sentences without 'if': ***Had I known**, I would have come earlier.* (Instead of *If I had known...*)
          - For emphasis with adverbs of place: ***Here comes** the bus.*
        - **Caution:** Overuse can make writing sound unnatural or overly formal.

        ### Lecture 3: Emphasis Techniques
        - **Repetition:** Repeating key words or phrases for impact.
        - **Sentence Fragments (used intentionally and sparingly):** For dramatic effect. *Silence. Absolute silence.*
        - **Short Sentences:** For punchiness after longer, more complex sentences.
        - **Climax Order:** Arranging ideas in order of increasing importance.
        - **Periodic Sentence:** The main idea (independent clause) is delayed until the end of the sentence, creating suspense. *After navigating treacherous mountain passes and enduring weeks of hardship, **the explorers finally reached their destination**.*
        - **Loose Sentence (Cumulative Sentence):** The main idea comes first, followed by modifying phrases and clauses. *The explorers finally reached their destination, after navigating treacherous mountain passes and enduring weeks of hardship.*

        ### Lecture 4: Figurative Language and Rhetorical Devices
        - **Simile:** Comparison using 'like' or 'as'. *He is **as brave as a lion**.*
        - **Metaphor:** Direct comparison stating one thing *is* another. *Her eyes **were pools of amethyst**.*
        - **Personification:** Giving human qualities to inanimate objects or abstract ideas. *The wind **whispered** through the trees.*
        - **Hyperbole:** Exaggeration for effect. *I'm so hungry I could eat a horse.*
        - **Understatement:** Intentionally making something seem less significant than it is.
        - **Rhetorical Questions:** Questions asked for effect, not expecting an answer.
        - **Alliteration and Assonance:** Repetition of consonant or vowel sounds.

        ### Lecture 5: Tone and Voice
        - **Tone:** The writer's attitude toward the subject or audience (e.g., formal, informal, serious, humorous, sarcastic).
        - **Voice:** The unique personality or style of the writer that comes through in the writing.
        - How word choice (diction), sentence structure, and figurative language contribute to tone and voice.
        - Maintaining a consistent tone appropriate for the purpose and audience.

        ### Lecture 6: Conciseness and Clarity
        - Eliminating wordiness: Redundancies, unnecessary jargon, passive voice (when active is better).
        - Using strong verbs and precise nouns.
        - Ensuring clear pronoun references.
        - Structuring paragraphs logically with clear topic sentences.

        **Practice:**
        1. Rewrite sentences to improve parallelism.
        2. Experiment with inversion in a few sentences for emphasis.
        3. Take a paragraph of your own writing and revise it using various emphasis techniques.
        4. Identify and incorporate examples of figurative language into a short piece of descriptive writing.
        5. Analyze passages from different authors to identify their tone and voice, and the techniques they use.`,
        prerequisites: ['module2_3'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module2_5',
        title: 'Common Grammatical Errors and Editing',
        description: 'Identify and correct common grammatical mistakes related to subject-verb agreement, pronoun agreement, modifiers, and more. Learn effective proofreading and editing strategies.',
        content: `Even proficient writers can make common grammatical errors. This module focuses on identifying and correcting these pitfalls and developing effective editing skills.

        ### Lecture 1: Subject-Verb Agreement
        - **Basic Rule:** Singular subjects take singular verbs; plural subjects take plural verbs.
        - **Challenges:**
          - Compound subjects joined by 'and' (usually plural).
          - Compound subjects joined by 'or' or 'nor' (verb agrees with the closer subject).
          - Indefinite pronouns (some singular, some plural, some depend on context: *each, everyone, either, neither, some, all, any, none*).
          - Collective nouns (e.g., *team, family, committee*) - can be singular or plural depending on whether they act as a unit or individuals.
          - Phrases between subject and verb (e.g., *The box of apples **is** heavy.*).
          - Sentences with inverted order (verb before subject, e.g., *There **are** many reasons.*).

        ### Lecture 2: Pronoun Agreement and Reference
        - **Pronoun-Antecedent Agreement:** Pronouns must agree in number (singular/plural) and gender with their antecedents (the nouns they refer to).
          *Example: **Each student** must bring **his or her** (or **their**) own book.* (Using 'their' as a singular gender-neutral pronoun is increasingly common).
        - **Vague Pronoun Reference:** Ensure pronouns clearly refer to a specific antecedent.
          *Incorrect: After John met Paul, **he** was very happy.* (Who is 'he'?)
        - **Pronoun Case:** Using the correct form of pronouns (subjective: I, he, she; objective: me, him, her; possessive: my, his, her).
          *Incorrect: **Me and her** went to the store.* *Correct: **She and I** went to the store.*

        ### Lecture 3: Modifiers (Adjectives and Adverbs)
        - **Correct Use of Adjectives and Adverbs:** Adjectives modify nouns/pronouns; adverbs modify verbs, adjectives, or other adverbs.
        - **Misplaced Modifiers:** Modifiers should be placed close to the word they describe to avoid confusion.
          *Incorrect: The robber was described as a tall man with a black hat **weighing 200 pounds**.* (Is the hat 200 pounds?)
        - **Dangling Modifiers:** Modifiers that don't logically modify any word in the sentence.
          *Incorrect: **Walking down the street**, the trees were beautiful.* (Who is walking?)
        - **Comparatives and Superlatives:** Correct forms for comparing two things (comparative, e.g., *taller, more beautiful*) or more than two things (superlative, e.g., *tallest, most beautiful*).

        ### Lecture 4: Verb Form and Tense Consistency
        - **Irregular Verbs:** Mastering common irregular verb forms (e.g., *go, went, gone; see, saw, seen*).
        - **Tense Shifts:** Maintain consistent verb tenses within a piece of writing unless there's a logical reason to shift. Avoid unnecessary shifts between past and present.

        ### Lecture 5: Common Word Choice Errors (Homophones, etc.)
        - *affect* vs. *effect*
        - *accept* vs. *except*
        - *than* vs. *then*
        - *its* vs. *it's*
        - *your* vs. *you're*
        - *their* vs. *there* vs. *they're*
        - *to* vs. *too* vs. *two*
        - *lay* vs. *lie*
        - *fewer* vs. *less*
        - And many others. Developing an awareness of these common pitfalls.

        ### Lecture 6: Proofreading and Editing Strategies
        - **Read Aloud:** Helps catch awkward phrasing and errors.
        - **Focus on One Type of Error at a Time:** e.g., one pass for spelling, one for punctuation, one for subject-verb agreement.
        - **Peer Review:** Getting a fresh pair of eyes on your work.
        - **Use Tools Wisely:** Spell checkers and grammar checkers can be helpful but are not foolproof. Understand their limitations.
        - **Take a Break:** Step away from your writing before proofreading to see it with fresh eyes.
        - **Check for Consistency:** In formatting, capitalization, terminology.

        **Practice:**
        1. Identify and correct subject-verb agreement errors in provided sentences.
        2. Revise sentences to fix pronoun agreement and reference issues.
        3. Correct misplaced and dangling modifiers.
        4. Edit a paragraph for consistent verb tenses and correct irregular verb forms.
        5. Proofread a passage containing common word choice errors and punctuation mistakes.`,
        prerequisites: ['module2_4'],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course3',
    title: 'Database Management Systems',
    description: 'Explore the core concepts of database management, including relational models, SQL, normalization, transaction management, and an introduction to NoSQL databases. Essential for developers and data analysts.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Computer Science',
    openStaxBookUrl: 'https://openstax.org/books/computer-science-introduction-programming/pages/1-introduction',
    modules: [
      {
        id: 'module3_1',
        title: 'Introduction to Databases',
        description: 'Understand fundamental database concepts, the importance of DBMS, relational models, and an introduction to SQL.',
        content: `### Lecture 1: What is a Database?
        - Definition of data, information, database. Data is raw facts, information is processed data. A database is an organized collection of structured information, or data, typically stored electronically in a computer system.
        - Purpose of databases: Storing, managing, and retrieving data efficiently, reliably, and securely.
        - Evolution of Data Management: File systems, hierarchical, network, relational, NoSQL.
        - Types of databases:
          - **Relational Databases (RDBMS):** Data stored in tables with predefined relationships (e.g., MySQL, PostgreSQL, SQL Server, Oracle).
          - **NoSQL Databases:** More flexible data models.
            - Key-Value Stores (e.g., Redis, DynamoDB)
            - Document Databases (e.g., MongoDB, Couchbase)
            - Column-Family Stores (e.g., Cassandra, HBase)
            - Graph Databases (e.g., Neo4j, Amazon Neptune)
        - Focus of this course will be primarily on Relational Databases.

        ### Lecture 2: Advantages of using a DBMS (Data Base Management System)
        - **Data Integrity:** Ensuring accuracy and consistency of data through constraints.
        - **Data Security:** Protecting data from unauthorized access.
        - **Data Consistency:** Ensuring that data remains in a consistent state, especially after transactions.
        - **Reduced Data Redundancy:** Minimizing duplication of data through normalization.
        - **Concurrent Access:** Allowing multiple users to access and modify data simultaneously without interference.
        - **Data Independence:** Separating data storage from application programs (physical and logical independence).
        - **Backup and Recovery:** Mechanisms for backing up data and recovering from failures.
        - **Data Abstraction:** Hiding complex storage details from users.

        ### Lecture 3: Relational Model Concepts
        - **Entities:** Real-world objects or concepts about which data is stored (e.g., Student, Course).
        - **Attributes:** Properties or characteristics of an entity (e.g., StudentID, StudentName for the Student entity).
        - **Tuples (Rows/Records):** A single instance of an entity in a table.
        - **Relations (Tables):** A set of tuples representing an entity type. Consists of rows and columns.
        - **Domains:** The set of permissible values for an attribute.

        ### Lecture 4: Keys in Relational Databases
        - **Super Key:** An attribute or set of attributes that uniquely identifies a tuple within a relation.
        - **Candidate Key:** A minimal super key (no proper subset is also a super key). A relation can have multiple candidate keys.
        - **Primary Key:** One of the candidate keys chosen by the database designer to uniquely identify tuples in a relation. Cannot contain NULL values.
        - **Alternate Key:** Candidate keys that are not chosen as the primary key.
        - **Foreign Key:** An attribute or set of attributes in one relation that refers to the primary key of another relation (or the same relation). Used to establish and enforce links between tables. Can contain NULL values.
        - **Composite Key:** A primary key that consists of two or more attributes.

        ### Lecture 5: Relationships Between Tables
        - How tables are linked using foreign keys.
        - **One-to-One (1:1):** Each record in Table A can be linked to at most one record in Table B, and vice versa.
        - **One-to-Many (1:N):** One record in Table A can be linked to many records in Table B, but one record in Table B can be linked to only one record in Table A. (e.g., One Customer can have Many Orders).
        - **Many-to-Many (M:N):** One record in Table A can be linked to many records in Table B, and one record in Table B can be linked to many records in Table A. (e.g., Many Students can enroll in Many Courses). Often implemented using a junction/linking table.

        ### Lecture 6: Schema and Instance
        - **Schema (Database Schema):** The logical design of the database. It defines the tables, attributes, data types, relationships, and constraints. It's like the blueprint of the database.
        - **Instance (Database Instance):** A snapshot of the data in the database at a particular moment in time. The actual content of the database.
        - Three-Schema Architecture: External Schema (User Views), Conceptual Schema (Logical Structure), Internal Schema (Physical Storage).

        ### Lecture 7: Introduction to SQL (Structured Query Language)
        - **What is SQL?** A standard language for accessing and manipulating relational databases.
        - **SQL Categories:**
          - **DDL (Data Definition Language):** Used to define the database structure or schema.
            - \`CREATE\`: To create databases, tables, views, indexes.
            - \`ALTER\`: To modify existing database objects.
            - \`DROP\`: To delete database objects.
            - \`TRUNCATE\`: To remove all records from a table (faster than DELETE, doesn't log individual row deletions).
          - **DML (Data Manipulation Language):** Used for managing data within schema objects.
            - \`SELECT\`: To retrieve data from one or more tables.
            - \`INSERT\`: To add new rows of data into a table.
            - \`UPDATE\`: To modify existing data in a table.
            - \`DELETE\`: To remove rows from a table.
          - **DCL (Data Control Language):** Used to control access to data in the database.
            - \`GRANT\`: To give users access privileges to database objects.
            - \`REVOKE\`: To withdraw users' access privileges.
          - **TCL (Transaction Control Language):** Used to manage transactions in the database.
            - \`COMMIT\`: To save all transactions to the database.
            - \`ROLLBACK\`: To undo transactions that have not yet been saved.
            - \`SAVEPOINT\`: To set a point within a transaction to which you can later roll back.
        - Basic \`SELECT\` statement syntax: \`SELECT column1, column2 FROM table_name;\`

        **Practice:**
        1. Identify entities and attributes for a simple scenario (e.g., a library system).
        2. Define primary and foreign keys for these entities.
        3. Sketch out the relationships between the tables.
        4. Write a simple \`CREATE TABLE\` SQL statement for one of the entities.`,
        videoUrl: 'https://www.youtube.com/embed/wR0jg0eagdU',
        prerequisites: [],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module3_2',
        title: 'Advanced SQL Queries',
        description: 'Dive deeper into SQL with complex queries, including various types of JOINs, aggregate functions, subqueries, views, and window functions.',
        content: `### Lecture 1: Filtering and Sorting Data
        - **WHERE clause:** Used to filter records.
          - Comparison operators: \`=\`, \`!=\` or \`<\>\`, \`>\`, \`<\`, \`>=\`, \`<=\`.
          - Logical operators: \`AND\`, \`OR\`, \`NOT\`.
          - \`IN\` operator: To specify multiple possible values for a column.
          - \`BETWEEN\` operator: To select values within a given range.
          - \`LIKE\` operator: For pattern matching (with \`%\` for multiple characters, \`_\` for a single character).
          - \`IS NULL\` / \`IS NOT NULL\`: To check for NULL values.
        - **ORDER BY clause:** Used to sort the result set in ascending (\`ASC\`, default) or descending (\`DESC\`) order.
          \`SELECT ProductName, Price FROM Products WHERE CategoryID = 1 ORDER BY Price DESC;\`

        ### Lecture 2: Aggregate Functions
        - Aggregate functions perform a calculation on a set of values and return a single value.
        - **\`COUNT()\`**: Returns the number of rows. \`COUNT(*)\` counts all rows; \`COUNT(column_name)\` counts non-NULL values in that column.
        - **\`SUM()\`**: Returns the total sum of a numeric column.
        - **\`AVG()\`**: Returns the average value of a numeric column.
        - **\`MAX()\`**: Returns the largest value of the selected column.
        - **\`MIN()\`**: Returns the smallest value of the selected column.
        - **\`GROUP BY\` clause:** Used with aggregate functions to group rows that have the same values in specified columns into summary rows.
          \`SELECT CategoryID, COUNT(*) AS NumberOfProducts FROM Products GROUP BY CategoryID;\`
        - **\`HAVING\` clause:** Used to filter groups created by the \`GROUP BY\` clause. Similar to \`WHERE\`, but \`WHERE\` filters rows before aggregation, and \`HAVING\` filters groups after aggregation.
          \`SELECT CategoryID, AVG(Price) FROM Products GROUP BY CategoryID HAVING AVG(Price) > 50;\`

        ### Lecture 3: JOIN Operations
        - JOINs are used to combine rows from two or more tables based on a related column between them.
        - **\`INNER JOIN\` (or just \`JOIN\`):** Returns records that have matching values in both tables.
          \`SELECT Orders.OrderID, Customers.CustomerName FROM Orders INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;\`
        - **\`LEFT JOIN\` (or \`LEFT OUTER JOIN\`):** Returns all records from the left table, and the matched records from the right table. The result is NULL from the right side if there is no match.
        - **\`RIGHT JOIN\` (or \`RIGHT OUTER JOIN\`):** Returns all records from the right table, and the matched records from the left table. The result is NULL from the left side if there is no match.
        - **\`FULL JOIN\` (or \`FULL OUTER JOIN\`):** Returns all records when there is a match in either left or right table. If there is no match, the result is NULL on the side that does not have a match. (Not all DBMS support FULL JOIN directly, may need to be simulated with UNION of LEFT and RIGHT JOINs).
        - **\`SELF JOIN\`:** Joining a table to itself, requires using table aliases. Useful for hierarchical data or comparing rows within the same table.
        - **Joining multiple tables:** Chaining JOIN clauses.

        ### Lecture 4: Subqueries (Nested Queries)
        - A subquery is a query nested inside another SQL query (e.g., within \`SELECT\`, \`FROM\`, \`WHERE\`, or \`HAVING\` clauses).
        - **Subqueries in the \`WHERE\` clause:**
          \`SELECT ProductName FROM Products WHERE CategoryID IN (SELECT CategoryID FROM Categories WHERE CategoryName = 'Beverages');\`
        - **Subqueries in the \`FROM\` clause (Derived Tables):** The subquery's result is treated as a temporary table.
          \`SELECT temp.AvgPrice FROM (SELECT AVG(Price) AS AvgPrice FROM Products) AS temp;\`
        - **Subqueries in the \`SELECT\` clause (Scalar Subqueries):** Must return a single value.
          \`SELECT OrderID, (SELECT CustomerName FROM Customers WHERE Customers.CustomerID = Orders.CustomerID) AS CustomerName FROM Orders;\`
        - **Correlated Subqueries:** A subquery that depends on the outer query for its values. It is executed once for each row processed by the outer query. Can be less efficient.
        - **\`EXISTS\` and \`NOT EXISTS\` operators:** Used with subqueries to check if the subquery returns any rows.

        ### Lecture 5: Views
        - A view is a virtual table based on the result-set of an SQL statement.
        - **Creating Views:** \`CREATE VIEW ViewName AS SELECT ...;\`
        - **Using Views:** Query a view just like a table: \`SELECT * FROM ViewName;\`
        - **Advantages of Views:**
          - **Simplicity:** Can simplify complex queries.
          - **Security:** Can restrict access to certain columns or rows of a table.
          - **Data Independence:** If the underlying table structure changes, the view can sometimes remain the same, providing logical data independence.
        - Updatable views vs. Non-updatable views.

        ### Lecture 6: Common Table Expressions (CTEs)
        - CTEs provide a way to define a temporary, named result set that you can reference within a \`SELECT\`, \`INSERT\`, \`UPDATE\`, or \`DELETE\` statement.
        - Syntax: \`WITH CteName AS (SELECT ...) SELECT ... FROM CteName;\`
        - Improves readability and maintainability of complex queries.
        - Can be recursive (useful for hierarchical data).

        ### Lecture 7: Window Functions
        - Window functions perform calculations across a set of table rows that are somehow related to the current row. Similar to aggregate functions, but they do not collapse rows.
        - Examples: \`ROW_NUMBER()\`, \`RANK()\`, \`DENSE_RANK()\`, \`LEAD()\`, \`LAG()\`, \`SUM() OVER (PARTITION BY ...)\`.
        - Useful for ranking, running totals, moving averages, etc.

        **Practice:**
        1. Write queries using various JOIN types on sample tables.
        2. Create queries with aggregate functions and \`GROUP BY\` / \`HAVING\`.
        3. Implement subqueries to solve complex data retrieval problems.
        4. Create a view for a frequently used complex query.
        5. Experiment with a simple window function like \`ROW_NUMBER()\`.`,
        prerequisites: ['module3_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module3_3',
        title: 'Database Design and Normalization',
        description: 'Learn the principles of good database design, including Entity-Relationship Diagrams (ERD) and the process of normalization (1NF, 2NF, 3NF, BCNF) to reduce redundancy and improve data integrity.',
        content: `Good database design is crucial for data integrity, efficiency, and maintainability. Normalization is a key process in achieving this.

        ### Lecture 1: Introduction to Database Design
        - Goals of database design: Represent data accurately, reduce redundancy, ensure data integrity, provide efficient access.
        - Database development lifecycle: Requirements analysis, conceptual design, logical design, physical design.
        - Top-down vs. Bottom-up design approaches.

        ### Lecture 2: Entity-Relationship (ER) Modeling
        - **ER Diagrams (ERD):** A graphical representation of entities and their relationships.
        - **Components of ERD:**
          - **Entities:** Represented by rectangles.
          - **Attributes:** Represented by ovals (or listed within the entity rectangle). Key attributes are often underlined.
          - **Relationships:** Represented by diamonds, connecting entities. Cardinality constraints (1:1, 1:N, M:N) are shown on the relationship lines.
        - Mapping ERDs to relational tables.

        ### Lecture 3: Functional Dependencies
        - **Definition:** A constraint between two sets of attributes in a relation. If A and B are sets of attributes, A → B (A determines B) means that for any two tuples t1 and t2 in the relation, if t1[A] = t2[A], then t1[B] = t2[B].
        - Importance in understanding data relationships and for normalization.
        - Armstrong's Axioms for functional dependencies (reflexivity, augmentation, transitivity).

        ### Lecture 4: Introduction to Normalization
        - **What is Normalization?** A process of organizing the attributes and tables of a relational database to minimize data redundancy and improve data integrity.
        - **Anomalies:**
          - **Insertion Anomaly:** Difficulty inserting data for one entity without data for another.
          - **Deletion Anomaly:** Unintended loss of data when a tuple is deleted.
          - **Update Anomaly:** Needing to update the same piece of data in multiple places, leading to inconsistencies if not all are updated.
        - Normal Forms (NF) as stages of normalization.

        ### Lecture 5: First Normal Form (1NF)
        - **Definition:** A relation is in 1NF if all its attributes contain atomic (indivisible) values, and there are no repeating groups. Each cell should hold a single value.
        - How to achieve 1NF.

        ### Lecture 6: Second Normal Form (2NF)
        - **Definition:** A relation is in 2NF if it is in 1NF and every non-prime attribute is fully functionally dependent on the entire primary key. (No partial dependencies on composite primary keys).
        - **Full Functional Dependency:** An attribute B is fully functionally dependent on A if A → B, and no proper subset of A also determines B.
        - How to achieve 2NF: Decompose tables to remove partial dependencies.

        ### Lecture 7: Third Normal Form (3NF)
        - **Definition:** A relation is in 3NF if it is in 2NF and there are no transitive dependencies of non-prime attributes on the primary key.
        - **Transitive Dependency:** If A → B and B → C, then A → C is a transitive dependency (assuming B is not part of any key and C is not part of A).
        - How to achieve 3NF: Decompose tables to remove transitive dependencies.

        ### Lecture 8: Boyce-Codd Normal Form (BCNF)
        - **Definition:** A stricter version of 3NF. A relation is in BCNF if for every non-trivial functional dependency X → Y, X is a superkey.
        - Most relations in 3NF are also in BCNF. BCNF addresses certain anomalies not handled by 3NF, especially with multiple overlapping candidate keys.
        - How to achieve BCNF.

        ### Lecture 9: Higher Normal Forms (Overview)
        - Brief introduction to 4NF (multi-valued dependencies) and 5NF (join dependencies).
        - Denormalization: When and why it might be considered (e.g., for performance reasons), and its trade-offs.

        **Practice:**
        1. Create an ERD for a small business (e.g., a bookstore or video rental).
        2. Identify functional dependencies in a given unnormalized table.
        3. Normalize a given table to 1NF, 2NF, and 3NF, explaining each step.
        4. Discuss scenarios where BCNF might be necessary over 3NF.`,
        prerequisites: ['module3_2'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module3_4',
        title: 'Transaction Management and Concurrency Control',
        description: 'Understand the concepts of database transactions (ACID properties), concurrency control mechanisms (locking, timestamping), and recovery techniques.',
        content: `Managing concurrent access and ensuring data consistency in the event of failures are critical aspects of database systems.

        ### Lecture 1: Introduction to Transactions
        - **What is a Transaction?** A logical unit of work that consists of one or more database operations. Transactions are treated as atomic units: either all operations are completed successfully, or none are.
        - **ACID Properties:**
          - **Atomicity:** A transaction is an indivisible unit; either all its operations are performed, or none are.
          - **Consistency:** A transaction must transform the database from one consistent state to another consistent state.
          - **Isolation:** Transactions should operate independently of each other. The intermediate state of a transaction should not be visible to other transactions.
          - **Durability:** Once a transaction is committed, its effects are permanent and should survive system failures.
        - Transaction states: Active, Partially Committed, Failed, Aborted, Committed.

        ### Lecture 2: Concurrency Control - The Need
        - **What is Concurrency?** Allowing multiple transactions to execute simultaneously.
        - **Benefits of Concurrency:** Increased throughput and resource utilization.
        - **Problems with Uncontrolled Concurrency:**
          - **Lost Update Problem:** One transaction's update is overwritten by another.
          - **Dirty Read (Uncommitted Dependency) Problem:** One transaction reads data written by another transaction that has not yet committed.
          - **Incorrect Summary Problem:** One transaction calculates an aggregate function while other transactions are updating values.
          - **Unrepeatable Read Problem:** A transaction re-reads data and finds that it has been modified by another committed transaction.
          - **Phantom Read Problem:** A transaction re-executes a query returning a set of rows that satisfies a search condition and finds that additional rows satisfying the condition have been inserted by another committed transaction.

        ### Lecture 3: Schedules and Serializability
        - **Schedule:** A sequence of operations from one or more transactions.
        - **Serial Schedule:** A schedule where operations of different transactions are not interleaved; transactions are executed one after another. Always produces correct results but has low throughput.
        - **Serializable Schedule:** A concurrent schedule whose effect is equivalent to some serial schedule. This is the goal of concurrency control.
        - Conflict Serializability vs. View Serializability.

        ### Lecture 4: Locking Mechanisms for Concurrency Control
        - **Locks:** Mechanisms to control access to data items.
        - **Types of Locks:**
          - **Binary Locks (Lock/Unlock):** Data item can be locked or unlocked.
          - **Shared/Exclusive Locks (Read/Write Locks):**
            - Shared Lock (S-lock): Multiple transactions can read the item.
            - Exclusive Lock (X-lock): Only one transaction can write (or read) the item.
        - **Two-Phase Locking (2PL) Protocol:**
          - Growing Phase: Transaction can acquire locks but cannot release any locks.
          - Shrinking Phase: Transaction can release locks but cannot acquire any new locks.
          - Guarantees serializability but can lead to deadlocks.
        - Strict 2PL, Rigorous 2PL.

        ### Lecture 5: Deadlock Handling
        - **Deadlock:** A situation where two or more transactions are waiting indefinitely for each other to release locks.
        - **Deadlock Prevention:** Preventing deadlocks by ensuring at least one of the necessary conditions for deadlock does not hold.
        - **Deadlock Detection:** Allowing deadlocks to occur, detecting them (e.g., using wait-for graphs), and then recovering.
        - **Deadlock Recovery:** Aborting one or more transactions involved in the deadlock. Victim selection.

        ### Lecture 6: Timestamp-Based Concurrency Control
        - Each transaction is assigned a unique timestamp.
        - Operations are ordered based on these timestamps.
        - Thomas's Write Rule.

        ### Lecture 7: Optimistic Concurrency Control (Validation-Based)
        - Assumes conflicts are rare. Transactions proceed without locking.
        - Phases: Read phase, Validation phase, Write phase.
        - If validation fails, the transaction is rolled back.

        ### Lecture 8: Database Recovery Techniques
        - **Need for Recovery:** System crashes, transaction failures, disk failures.
        - **Log-Based Recovery:** Maintaining a log of all transaction operations.
          - \`UNDO\` and \`REDO\` operations.
        - **Checkpoints:** Periodically saving the database state and log information to reduce recovery time.
        - Deferred Update vs. Immediate Update recovery schemes.

        **Practice:**
        1. Describe the ACID properties in your own words with examples.
        2. Explain a lost update problem with a specific scenario.
        3. Compare and contrast Two-Phase Locking with Timestamp-based protocols.
        4. How does a wait-for graph help in deadlock detection?
        5. Why are checkpoints important in database recovery?`,
        prerequisites: ['module3_3'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module3_5',
        title: 'Introduction to NoSQL Databases',
        description: 'Explore the world beyond relational databases. Learn about different types of NoSQL databases (Key-Value, Document, Column-Family, Graph), their use cases, and the CAP theorem.',
        content: `While relational databases are powerful, NoSQL databases offer alternative data models that can be more suitable for specific types of applications and data.

        ### Lecture 1: Limitations of Relational Databases
        - Scalability challenges (especially horizontal scaling for write-heavy loads).
        - Rigidity of schema.
        - Difficulty handling unstructured or semi-structured data.
        - Impedance mismatch with object-oriented programming languages.

        ### Lecture 2: What are NoSQL Databases?
        - "Not Only SQL" or "Non-Relational."
        - Characteristics: Schema-less or flexible schema, horizontal scalability, high availability, distributed nature.
        - BASE properties (Basically Available, Soft state, Eventual consistency) as an alternative to ACID.

        ### Lecture 3: The CAP Theorem (Brewer's Theorem)
        - A distributed database system can only simultaneously guarantee two out of the following three properties:
          - **Consistency:** All nodes see the same data at the same time.
          - **Availability:** Every request receives a (non-error) response – without guarantee that it contains the most recent write.
          - **Partition Tolerance:** The system continues to operate despite an arbitrary number of messages being dropped (or delayed) by the network between nodes.
        - Understanding the trade-offs (CP, AP, CA - though CA is less common in practice for distributed systems).

        ### Lecture 4: Types of NoSQL Databases - Key-Value Stores
        - **Concept:** Data stored as a collection of key-value pairs. Simple model, highly scalable.
        - **Operations:** Get, Put, Delete.
        - **Examples:** Redis, Amazon DynamoDB (also a document DB), Riak.
        - **Use Cases:** Caching, session management, user profiles.

        ### Lecture 5: Types of NoSQL Databases - Document Databases
        - **Concept:** Data stored in documents (e.g., JSON, BSON, XML). Documents are self-contained and can have nested structures. Flexible schema.
        - **Examples:** MongoDB, Couchbase, Amazon DocumentDB.
        - **Use Cases:** Content management systems, e-commerce platforms, mobile apps.

        ### Lecture 6: Types of NoSQL Databases - Column-Family (Wide-Column) Stores
        - **Concept:** Data stored in columns rather than rows. Tables consist of rows, but each row can have a different set of columns. Highly scalable for write-heavy workloads and large datasets.
        - **Examples:** Apache Cassandra, Google Bigtable, Apache HBase.
        - **Use Cases:** Time-series data, logging, IoT data, recommendation engines.

        ### Lecture 7: Types of NoSQL Databases - Graph Databases
        - **Concept:** Data stored as nodes (entities) and edges (relationships). Optimized for traversing relationships.
        - **Properties:** Nodes can have properties. Edges can have properties and directions.
        - **Examples:** Neo4j, Amazon Neptune, JanusGraph.
        - **Use Cases:** Social networks, fraud detection, knowledge graphs, recommendation systems based on connections.

        ### Lecture 8: Choosing the Right Database
        - Relational vs. NoSQL: When to use which.
        - Factors to consider: Data model, consistency requirements, scalability needs, query patterns, development team expertise.
        - Polyglot Persistence: Using multiple database technologies within a single application.

        **Practice:**
        1. For a given application scenario (e.g., a social media feed, an e-commerce product catalog, a real-time analytics dashboard), discuss which type of NoSQL database might be most appropriate and why.
        2. Explain the CAP theorem and give an example of a system that prioritizes AP and one that prioritizes CP.
        3. Compare the data model of a document database with a relational database for storing blog posts and comments.
        4. How would you model a simple "friendship" relationship in a graph database versus a relational database?`,
        prerequisites: ['module3_4'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course4',
    title: 'Operating Systems Concepts',
    description: 'Learn the fundamental principles of operating systems, including process management, memory management, file systems, I/O, and concurrency.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Computer Science',
    openStaxBookUrl: 'https://openstax.org/books/computer-science-introduction-programming/pages/1-introduction',
    modules: [
      {
        id: 'module4_1',
        title: 'OS Fundamentals',
        description: 'Explore the roles and types of operating systems, processes, threads, and inter-process communication.',
        content: `### Lecture 1: What is an Operating System?
        - **Definition:** An OS is system software that manages computer hardware and software resources and provides common services for computer programs.
        - **Role of an OS:**
          - **Resource Manager:** Manages CPU, memory, I/O devices, files. Allocates resources efficiently and fairly.
          - **Extended Machine (Abstract Machine/Virtual Machine):** Provides a simpler, cleaner, and more abstract interface to the hardware for users and applications. Hides hardware complexity.
        - **Main Functions:** Process management, memory management, file system management, I/O device management, security, networking, user interface.
        - **Goals of an OS:** Convenience for users, efficiency of resource utilization.

        ### Lecture 2: Evolution and Types of Operating Systems
        - **Early Systems:** Bare machine, resident monitors.
        - **Batch Systems:** Jobs with similar needs are batched together and run sequentially.
        - **Multiprogramming Systems:** Multiple jobs kept in memory simultaneously; CPU switches between them to keep it busy. Increases CPU utilization.
        - **Timesharing (Multitasking) Systems:** CPU time is shared among multiple interactive users. Each user gets a small time slice (quantum). Provides quick response time.
        - **Real-time Operating Systems (RTOS):** Used for systems with strict time constraints (e.g., industrial control, medical systems). Hard RTOS vs. Soft RTOS.
        - **Distributed Operating Systems:** Manage a group of independent computers and make them appear to be a single computer.
        - **Network Operating Systems:** Provide file sharing and other network services.
        - **Mobile Operating Systems:** Designed for smartphones, tablets (e.g., Android, iOS).
        - **Embedded Operating Systems:** Designed for specific tasks in embedded systems.

        ### Lecture 3: Operating System Structure
        - **Monolithic Structure:** Entire OS runs as a single program in kernel mode. Simple but less modular.
        - **Layered Structure:** OS divided into layers, each built on top of lower layers. Good for modularity but can be inefficient.
        - **Microkernel Structure:** Only essential OS services run in the kernel (e.g., IPC, basic scheduling). Other services run as user-level processes. More robust and secure but can have performance overhead due to message passing.
        - **Modular Structure (e.g., Loadable Kernel Modules):** Core kernel with dynamically loadable modules. Combines benefits of monolithic and microkernel approaches.
        - **Hybrid Systems:** Combine features from different structures (e.g., Windows, macOS).

        ### Lecture 4: Processes
        - **Process Concept:** A program in execution. More than just program code; includes current activity (program counter, processor registers), stack, data section, heap.
        - **Process States:**
          - **New:** The process is being created.
          - **Ready:** The process is waiting to be assigned to a processor.
          - **Running:** Instructions are being executed.
          - **Waiting (Blocked):** The process is waiting for some event to occur (e.g., I/O completion or signal).
          - **Terminated:** The process has finished execution.
        - **Process Control Block (PCB) / Task Control Block (TCB):** Data structure containing information associated with each process (process state, program counter, CPU registers, scheduling information, memory-management information, accounting information, I/O status information).

        ### Lecture 5: Threads
        - **Thread Concept:** A basic unit of CPU utilization; it comprises a thread ID, a program counter, a register set, and a stack. It shares with other threads belonging to the same process its code section, data section, and other OS resources like open files and signals.
        - **Benefits of Threads (Multithreading):**
          - **Responsiveness:** Allows an application to continue running even if part of it is blocked.
          - **Resource Sharing:** Threads share memory and resources of the process by default.
          - **Economy:** Cheaper to create and context-switch threads than processes.
          - **Scalability:** Can take advantage of multiprocessor architectures.
        - **User Threads vs. Kernel Threads:**
          - **User Threads:** Managed by a user-level threads library without kernel support. Faster to create and manage. If one user thread blocks, the entire process might block.
          - **Kernel Threads:** Supported and managed directly by the OS. Slower to create and manage. If one kernel thread blocks, others can continue.
        - **Multithreading Models:** Many-to-One, One-to-One, Many-to-Many.

        ### Lecture 6: Inter-Process Communication (IPC)
        - Processes can be independent or cooperating. Cooperating processes can affect or be affected by other processes.
        - **Reasons for IPC:** Information sharing, computation speedup, modularity, convenience.
        - **Two fundamental models of IPC:**
          - **Shared Memory Systems:** A region of memory is shared by cooperating processes. Processes can exchange information by reading and writing data to the shared region. Faster but requires synchronization to manage access.
          - **Message Passing Systems:** Processes communicate with each other without resorting to shared variables. IPC facility provides two operations: \`send(message)\` and \`receive(message)\`.
            - Direct Communication: Each process must explicitly name the recipient or sender.
            - Indirect Communication: Messages are sent to and received from mailboxes (or ports).
        - **Synchronization:** Needed for both models to coordinate process execution.

        **Practice:**
        1. Compare and contrast processes and threads.
        2. Describe the different process states and the transitions between them.
        3. Explain the advantages of a microkernel OS structure over a monolithic one. What are the disadvantages?
        4. Give examples of applications where multithreading would be beneficial.
        5. Differentiate between shared memory and message passing IPC. Provide a scenario for each.`,
        videoUrl: 'https://www.youtube.com/embed/26QPDBe-NB8',
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module4_2',
        title: 'CPU Scheduling',
        description: 'Understand CPU scheduling algorithms, criteria for algorithm selection, and concepts like deadlocks.',
        content: `CPU scheduling is the basis of multiprogrammed operating systems. By switching the CPU among processes, the OS can make the computer more productive.

        ### Lecture 1: Basic Concepts of CPU Scheduling
        - **CPU-I/O Burst Cycle:** Process execution consists of a cycle of CPU execution and I/O wait. Processes alternate between these two states.
        - **CPU Scheduler (Short-term scheduler):** Selects a process from the processes in memory that are ready to execute and allocates the CPU to that process.
        - **When Scheduling Decisions Occur:**
          1. When a process switches from running to waiting state (e.g., I/O request).
          2. When a process switches from running to ready state (e.g., interrupt occurs).
          3. When a process switches from waiting to ready state (e.g., I/O completion).
          4. When a process terminates.
        - **Preemptive vs. Non-preemptive Scheduling:**
          - **Non-preemptive:** Once the CPU has been allocated to a process, the process keeps the CPU until it releases it either by terminating or by switching to the waiting state.
          - **Preemptive:** The CPU can be taken away from a running process (e.g., when a higher-priority process becomes ready, or a time quantum expires).
        - **Dispatcher:** The module that gives control of the CPU to the process selected by the short-term scheduler. Involves: switching context, switching to user mode, jumping to the proper location in the user program to restart that program. Dispatch latency should be minimal.

        ### Lecture 2: Scheduling Criteria
        - Different scheduling algorithms have different properties, and the choice of a particular algorithm may favor one class of processes over another. Criteria include:
          - **CPU Utilization:** Keep the CPU as busy as possible (typically 40% to 90%).
          - **Throughput:** Number of processes completed per time unit.
          - **Turnaround Time:** Amount of time to execute a particular process (from submission to completion).
          - **Waiting Time:** Amount of time a process has been waiting in the ready queue.
          - **Response Time:** Amount of time it takes from when a request was submitted until the first response is produced (for interactive systems).
        - Optimization goals: Maximize CPU utilization and throughput; minimize turnaround time, waiting time, and response time.

        ### Lecture 3: First-Come, First-Served (FCFS) Scheduling
        - Simplest scheduling algorithm. The process that requests the CPU first is allocated the CPU first.
        - Implemented with a FIFO queue.
        - Non-preemptive.
        - **Advantages:** Simple to understand and implement.
        - **Disadvantages:** Average waiting time can be long. Subject to the "convoy effect" where short processes get stuck waiting for long processes. Not suitable for time-sharing systems.

        ### Lecture 4: Shortest-Job-First (SJF) Scheduling
        - Associates with each process the length of its next CPU burst. Uses these lengths to schedule the process with the shortest time.
        - **Non-preemptive SJF:** Once the CPU is given to the process, it cannot be preempted until it completes its CPU burst.
        - **Preemptive SJF (Shortest-Remaining-Time-First - SRTF):** If a new process arrives with a CPU burst length less than the remaining time of the current executing process, preempt.
        - SJF is optimal – gives the minimum average waiting time for a given set of processes.
        - **Difficulty:** Knowing the length of the next CPU request. Often predicted (e.g., using exponential averaging of previous CPU bursts).

        ### Lecture 5: Priority Scheduling
        - A priority number (integer) is associated with each process. The CPU is allocated to the process with the highest priority (smallest integer often implies highest priority).
        - Can be preemptive or non-preemptive.
        - SJF is a special case of priority scheduling where priority is the predicted next CPU burst time.
        - **Problem:** Starvation – low priority processes may never execute.
        - **Solution:** Aging – as time progresses, increase the priority of processes that have been waiting for a long time.

        ### Lecture 6: Round Robin (RR) Scheduling
        - Designed especially for time-sharing systems.
        - Similar to FCFS but with preemption. A small unit of time, called a time quantum or time slice (typically 10-100 milliseconds), is defined.
        - The ready queue is treated as a circular queue. The CPU scheduler goes around the ready queue, allocating the CPU to each process for a time interval of up to 1 time quantum.
        - **Performance:**
          - If quantum is large (∞) → FCFS.
          - If quantum is small → overhead of context switching is high.
        - Average waiting time can be long, but response time is generally better.

        ### Lecture 7: Multilevel Queue Scheduling
        - Partitions the ready queue into several separate queues (e.g., foreground/interactive, background/batch).
        - Each queue has its own scheduling algorithm (e.g., RR for foreground, FCFS for background).
        - Scheduling must be done between the queues:
          - Fixed-priority preemptive scheduling (e.g., serve all from foreground then from background). Possibility of starvation.
          - Time slice among queues (e.g., 80% to foreground, 20% to background).

        ### Lecture 8: Multilevel Feedback Queue Scheduling
        - Allows a process to move between the various queues. Aging can be implemented this way.
        - Defined by parameters: number of queues, scheduling algorithms for each queue, method to determine when to upgrade/demote a process.
        - Most complex but also most general scheduling algorithm. Can be configured to match a specific system.

        **Practice:**
        1. For a given set of processes with arrival times and CPU burst times, calculate the average waiting time and turnaround time for FCFS, non-preemptive SJF, SRTF, and RR (with a given quantum).
        2. Discuss the pros and cons of preemptive vs. non-preemptive scheduling.
        3. How can priority scheduling lead to starvation, and how can aging solve this?
        4. Why is Round Robin suitable for interactive systems? What is the impact of the time quantum size?`,
        prerequisites: ['module4_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module4_3',
        title: 'Memory Management',
        description: 'Learn how operating systems manage memory, including techniques like paging, segmentation, virtual memory, and page replacement algorithms.',
        content: `Memory management is a crucial function of the OS, determining how memory is allocated to processes.

        ### Lecture 1: Basic Memory Management Concepts
        - **Address Binding:** Mapping from one address space to another (e.g., symbolic addresses to relocatable addresses to absolute addresses). Can happen at compile time, load time, or execution time.
        - **Logical vs. Physical Address Space:**
          - **Logical Address (Virtual Address):** Generated by the CPU.
          - **Physical Address:** Address seen by the memory unit.
        - **Memory Management Unit (MMU):** Hardware device that maps virtual to physical addresses at run time.
        - **Dynamic Loading:** Routine is not loaded until it is called. Better memory-space utilization.
        - **Dynamic Linking and Shared Libraries:** Linking postponed until execution time. Small piece of code, stub, used to locate the appropriate memory-resident library routine. Stub replaces itself with the address of the routine, and executes the routine.

        ### Lecture 2: Swapping
        - A process can be swapped temporarily out of memory to a backing store (e.g., disk), and then brought back into memory for continued execution.
        - Backing store – fast disk large enough to accommodate copies of all memory images for all users.
        - Roll out, roll in – swapping variant used for priority-based scheduling algorithms; lower-priority process is swapped out so higher-priority process can be loaded and executed.
        - Major part of swap time is transfer time; total transfer time is directly proportional to the amount of memory swapped.

        ### Lecture 3: Contiguous Memory Allocation
        - Main memory usually divided into two partitions: Resident OS (usually held in low memory with interrupt vector) and User processes (held in high memory).
        - **Single-partition allocation:** Early method, OS and one user process.
        - **Multiple-partition allocation:**
          - **Fixed-partition scheme (MFT):** Memory divided into fixed-size partitions. Each partition may contain exactly one process. Degree of multiprogramming limited by the number of partitions.
          - **Variable-partition scheme (MVT):** OS keeps a table of available memory blocks (holes). When a process arrives, it is allocated memory from a hole large enough to accommodate it.
          - Hole allocation strategies: First-fit, Best-fit, Worst-fit.
        - **Fragmentation:**
          - **External Fragmentation:** Total memory space exists to satisfy a request, but it is not contiguous.
          - **Internal Fragmentation:** Allocated memory may be slightly larger than requested memory; this size difference is memory internal to a partition, but not being used.

        ### Lecture 4: Paging
        - A memory-management scheme that permits the physical address space of a process to be noncontiguous.
        - Divides physical memory into fixed-sized blocks called **frames**.
        - Divides logical memory into blocks of the same size called **pages**.
        - OS keeps track of all free frames. To run a program of size N pages, need to find N free frames and load program.
        - **Page Table:** Used to translate logical to physical addresses. Contains the base address of each page in physical memory.
        - Address translation: Logical address (page number, offset) → Physical address (frame number, offset).
        - Solves external fragmentation. Can have internal fragmentation in the last page.
        - Hardware support for paging (page table registers, TLB).

        ### Lecture 5: Page Table Structure
        - Hierarchical Paging (e.g., Two-Level Page Tables).
        - Hashed Page Tables.
        - Inverted Page Tables.

        ### Lecture 6: Segmentation
        - Memory-management scheme that supports user view of memory. A program is a collection of segments (e.g., code segment, data segment, stack segment).
        - Logical address consists of a two tuple: <segment-number, offset>.
        - **Segment Table:** Maps two-dimensional physical addresses; each table entry has:
          - **Base:** Contains the starting physical address where the segments reside in memory.
          - **Limit:** Specifies the length of the segment.
        - Segmentation with Paging (e.g., Intel architecture).

        ### Lecture 7: Virtual Memory - Demand Paging
        - Allows execution of processes that are not completely in memory.
        - **Demand Paging:** Bring a page into memory only when it is needed. Less I/O needed, less memory needed, faster response, more users.
        - **Page Fault:** If a process tries to access a page that was not brought into memory, a page fault trap to OS occurs.
        - Handling a page fault: OS looks at another table to decide if invalid reference (abort) or just not in memory. Get empty frame, swap page into frame via scheduled disk operation, reset page table, set validation bit = v, restart the instruction that caused the page fault.

        ### Lecture 8: Page Replacement Algorithms
        - If no free frame is available when a page fault occurs, a victim frame must be selected to be swapped out.
        - **Goal:** Select a page that is least likely to be used in the near future.
        - Common algorithms:
          - **FIFO (First-In, First-Out):** Simple, but can suffer from Belady's Anomaly.
          - **Optimal (OPT or MIN):** Replaces the page that will not be used for the longest period of time. Lowest page-fault rate, but impossible to implement (requires future knowledge). Used for comparison.
          - **LRU (Least Recently Used):** Replaces the page that has not been used for the longest period of time. Good approximation of OPT. Implementation can be costly (counters or stack).
          - **LRU Approximation Algorithms:** Reference bit, Second-chance algorithm.
          - **Counting-Based Algorithms:** LFU (Least Frequently Used), MFU (Most Frequently Used).

        ### Lecture 9: Thrashing
        - If a process does not have “enough” pages, the page-fault rate is very high.
        - This leads to low CPU utilization and the OS thinking it needs to increase the degree of multiprogramming, further exacerbating the problem.
        - Thrashing ≡ a process is busy swapping pages in and out.
        - Solutions: Working-set model, Page-Fault Frequency (PFF).

        **Practice:**
        1. Explain the difference between logical and physical addresses. What is the role of the MMU?
        2. Compare paging and segmentation. What are the advantages and disadvantages of each?
        3. Given a reference string of page accesses, calculate the number of page faults for FIFO, LRU, and OPT page replacement algorithms (assume a fixed number of frames).
        4. What is thrashing? How can it be prevented?`,
        prerequisites: ['module4_2'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module4_4',
        title: 'File Systems',
        description: 'Understand the concepts of file systems, directory structures, file allocation methods, and disk management.',
        content: `The file system provides the mechanism for online storage and access to both data and programs.

        ### Lecture 1: File Concept
        - **File Definition:** A named collection of related information that is recorded on secondary storage (e.g., disks).
        - **File Attributes:** Name, identifier, type, location, size, protection, time & date, user identification.
        - **File Operations:** Create, write, read, reposition (seek), delete, truncate.
        - **File Types:** Executable, object, source code, batch, text, word processor, library, archive, multimedia. Often indicated by file extension.

        ### Lecture 2: Access Methods
        - **Sequential Access:** Information in the file is processed in order, one record after the other (e.g., editor, compiler). Most common.
        - **Direct Access (Relative Access):** A file is made up of fixed-length logical records that allow programs to read and write records rapidly in no particular order. Based on disk model of a file.
        - **Indexed Access:** Based on direct access, but involves an index file containing pointers to actual data records. Allows efficient searching for records based on key values.

        ### Lecture 3: Directory Structure
        - A collection of nodes containing information about all files.
        - **Single-Level Directory:** All files are in the same directory. Simple but leads to naming conflicts.
        - **Two-Level Directory:** Each user has their own user file directory (UFD). Solves name collision but isolates users.
        - **Tree-Structured Directory:** Directories can contain other directories (subdirectories) and files. Most common. Allows grouping. Pathnames (absolute and relative).
        - **Acyclic-Graph Directory:** Allows directories to share subdirectories and files (using links). More flexible but more complex (e.g., ensuring no cycles, reference counting for deletion).
        - **General Graph Directory:** Cycles can exist. Requires garbage collection to detect and reclaim unused disk space.

        ### Lecture 4: File System Mounting
        - A file system must be mounted before it can be accessed.
        - The OS is given the name of the device and the mount point (an existing empty directory).
        - The OS verifies that the device contains a valid file system and then "splices" the new file system onto the mount point.

        ### Lecture 5: File Sharing and Protection
        - **Sharing:**
          - Multiple users accessing the same file.
          - Issues: Consistency, managing access rights.
          - Remote file systems (e.g., NFS, CIFS).
        - **Protection:** Mechanisms to control who can do what.
          - Types of access: Read, write, execute, append, delete, list.
          - Access control lists (ACL): Specifies user and types of access allowed for each file/directory.
          - Grouping: Owner, group, universe (UGO model in UNIX).

        ### Lecture 6: File System Implementation - Allocation Methods
        - How disk blocks are allocated for files.
        - **Contiguous Allocation:** Each file occupies a set of contiguous blocks on the disk. Simple, good performance (minimal seek time). Problems: external fragmentation, finding space for new files, determining file size beforehand.
        - **Linked Allocation:** Each file is a linked list of disk blocks; blocks may be scattered anywhere on the disk. Directory contains pointer to first and last blocks. Solves external fragmentation. Problems: no random access (slow sequential access), space for pointers, reliability (losing a pointer). FAT (File Allocation Table) is a variation.
        - **Indexed Allocation:** Brings all pointers together into an index block. Each file has its own index block(s). Supports direct access, no external fragmentation. Problems: waste of space if index block is too large for small files, how large should index block be? Linked schemes for index blocks (multi-level index).

        ### Lecture 7: Free-Space Management
        - OS needs to keep track of free disk blocks.
        - **Bit Vector (Bitmap):** Each block is represented by 1 bit. If block is free, bit is 1; if allocated, bit is 0. Simple, efficient to find contiguous free blocks. Can be large.
        - **Linked List:** Link together all free disk blocks, keeping a pointer to the first free block in a special location. Inefficient to find contiguous space.
        - **Grouping:** Store addresses of n free blocks in the first free block. The first n-1 are free, the last one points to another block of n free blocks.
        - **Counting:** Keep track of contiguous blocks of free space (address of first free block and number of contiguous free blocks).

        ### Lecture 8: Disk Structure and Disk Scheduling
        - **Disk Structure:** Magnetic disks provide bulk of secondary storage. Platters, tracks, sectors, cylinders.
        - **Disk Scheduling:** OS responsible for using hardware efficiently – for the disk drives, this means having a fast access time and disk bandwidth.
          - Access time = Seek time + Rotational latency + Transfer time.
          - Seek time is dominant. Goal of disk scheduling is to minimize seek time.
        - **Algorithms:**
          - **FCFS (First-Come, First-Served):** Simple, fair, but not optimal for seek time.
          - **SSTF (Shortest Seek Time First):** Selects request with minimum seek time from current head position. Can cause starvation.
          - **SCAN (Elevator Algorithm):** Disk arm starts at one end and moves towards other end, servicing requests as it reaches each cylinder, until it gets to the other end, where head movement is reversed.
          - **C-SCAN (Circular SCAN):** Provides more uniform wait time. Head moves from one end to other, servicing requests. When it reaches other end, immediately returns to beginning without servicing requests on return trip.
          - **LOOK / C-LOOK:** Versions of SCAN / C-SCAN where arm only goes as far as the last request in each direction.

        **Practice:**
        1. Compare contiguous, linked, and indexed file allocation methods.
        2. Explain the difference between a tree-structured directory and an acyclic-graph directory.
        3. How does the SCAN disk scheduling algorithm work? How does C-SCAN improve upon it?
        4. Why is free-space management important, and what are common techniques?`,
        prerequisites: ['module4_3'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module4_5',
        title: 'I/O Management and Disk Scheduling',
        description: 'Learn about I/O hardware, application I/O interface, kernel I/O subsystem, and various disk scheduling algorithms to optimize disk performance.',
        content: `Input/Output (I/O) management is a major component of operating system design and operation.

        ### Lecture 1: I/O Hardware Principles
        - **Variety of I/O Devices:** Disks, tapes, serial ports, parallel ports, network adapters, keyboards, mice, screens, sensors, controllers.
        - **Device Controllers:** Electronics that operate a port, a bus, or a device.
        - **Communication with CPU:**
          - **Polling (Programmed I/O - PIO):** CPU repeatedly checks the status of the I/O device. CPU intensive.
          - **Interrupts:** Device controller notifies CPU when I/O is complete or an error occurs. CPU can do other work while I/O is in progress.
          - **Direct Memory Access (DMA):** For high-speed I/O devices. Device controller transfers blocks of data from buffer storage directly to main memory without CPU intervention.

        ### Lecture 2: Application I/O Interface
        - OS provides a standard interface for applications to interact with I/O devices, hiding device-specific details.
        - **Block Devices:** Store information in fixed-size blocks, each with its own address (e.g., disks). Operations: read, write, seek.
        - **Character Devices (Stream Devices):** Deliver or accept a stream of characters, without regard to any block structure (e.g., keyboards, mice, printers). Operations: get, put.
        - **Network Devices:** Sockets interface.
        - **Clocks and Timers:** Provide current time, elapsed time, timer.
        - **Blocking vs. Non-blocking I/O:**
          - **Blocking:** Process suspended until I/O completed. Easy to use and understand.
          - **Non-blocking:** I/O call returns as much as available. Implemented via multi-threading or asynchronous I/O.
          - **Asynchronous I/O:** Process runs while I/O executes. I/O subsystem signals process when I/O completed.

        ### Lecture 3: Kernel I/O Subsystem
        - Provides services related to I/O.
        - **I/O Scheduling:** Managing the order of I/O requests to improve overall system performance and fairness.
        - **Buffering:** Storing data in memory while transferring between devices or between device and application. Copes with speed mismatches, data transfer size differences.
        - **Caching:** Storing parts of data in faster storage (memory) for performance.
        - **Spooling:** Holding output for a device (e.g., printer) if it can accept only one request at a time.
        - **Error Handling:** OS must handle I/O errors.
        - **I/O Protection:** Ensure user process can only access devices it is allowed to.

        ### Lecture 4: Disk Structure Review
        - Magnetic disks: platters, surfaces, tracks, sectors, cylinders.
        - Disk addressing: Cylinder, Head, Sector (CHS) or Logical Block Addressing (LBA).
        - Disk performance parameters: Seek time, rotational latency, transfer rate.

        ### Lecture 5: Disk Scheduling Algorithms
        - **Goal:** Minimize seek time to improve disk access performance. Seek time is the time for the disk arm to move the heads to the cylinder containing the desired sector.
        - **FCFS (First-Come, First-Served):** Simplest. Fair but generally poor performance.
        - **SSTF (Shortest Seek Time First):** Selects the request with the minimum seek time from the current head position. Can cause starvation of some requests.
        - **SCAN (Elevator Algorithm):** The disk arm starts at one end of the disk and moves toward the other end, servicing requests as it reaches each cylinder, until it gets to the other end, where its direction of movement is reversed.
        - **C-SCAN (Circular SCAN):** Provides a more uniform wait time than SCAN. The head moves from one end of the disk to the other, servicing requests as it goes. When it reaches the other end, however, it immediately returns to the beginning of the disk without servicing any requests on the return trip.
        - **LOOK and C-LOOK:** Versions of SCAN and C-SCAN where the arm only goes as far as the last request in each direction, then reverses immediately without going to the end of the disk.

        ### Lecture 6: RAID (Redundant Array of Independent Disks)
        - **Concept:** Using multiple disks working together to improve performance and/or reliability.
        - **RAID Levels:**
          - **RAID 0 (Striping):** Non-redundant. Data is split across disks. Improves performance but no fault tolerance.
          - **RAID 1 (Mirroring):** Data is duplicated on two disks. High reliability, good read performance, write performance can be slower.
          - **RAID 5 (Striping with Distributed Parity):** Data and parity information are striped across multiple disks. Good balance of performance and fault tolerance (can withstand one disk failure).
          - **RAID 6 (Striping with Dual Distributed Parity):** Similar to RAID 5 but with two parity blocks. Can withstand two disk failures.
          - **RAID 10 (1+0) (Stripe of Mirrors):** Combines mirroring and striping. Good performance and reliability.
        - Other levels and nested RAID configurations.

        **Practice:**
        1. Compare polling, interrupts, and DMA for CPU-device communication.
        2. Explain the purpose of buffering and caching in the I/O subsystem.
        3. Given a sequence of disk requests and current head position, illustrate how FCFS, SSTF, SCAN, and C-LOOK scheduling algorithms would service these requests. Calculate total head movement for each.
        4. Describe the key differences and use cases for RAID 0, RAID 1, and RAID 5.`,
        prerequisites: ['module4_4'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
    ],
  },
  {
    id: 'course5',
    title: 'C Programming Fundamentals',
    description: 'Master the basics of the C programming language, from syntax and data types to control flow, functions, arrays, strings, pointers, and structures.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Programming',
    openStaxBookUrl: 'https://openstax.org/books/computer-science-introduction-programming/pages/1-introduction',
    modules: [
      {
        id: 'module5_1',
        title: 'C Basics: Syntax and Data Types',
        description: 'Get started with C programming, covering basic syntax, variables, fundamental data types, and operators.',
        content: `### Lecture 1: Introduction to C
        - **History of C:** Developed by Dennis Ritchie at Bell Labs in the early 1970s.
        - **Characteristics of C:**
          - Procedural (Imperative) language.
          - Structured language (supports functions, blocks).
          - Mid-level language (combines features of high-level and low-level languages).
          - Fast and efficient.
          - Portable (can be compiled on various platforms).
          - Foundation for many other languages (C++, C#, Java, Python).
        - **Setting up the C Environment:** Compiler (e.g., GCC, Clang), IDE (e.g., VS Code with C/C++ extension, Code::Blocks, Dev-C++).
        - **Your First C Program ("Hello, World!"):**
          \`\`\`c
          #include <stdio.h> // Preprocessor directive to include standard input/output library

          int main() { // main function - execution starts here
              printf("Hello, World!\\n"); // printf for output, \\n for newline
              return 0; // Indicates successful execution
          }
          \`\`\`
        - **Compilation and Execution Process:** Source code (.c) → Preprocessing → Compilation (to assembly code) → Assembly (to object code .o/.obj) → Linking (with libraries) → Executable file (.exe or a.out).

        ### Lecture 2: Variables, Constants, and Data Types
        - **Variables:** Named memory locations used to store data that can change during program execution.
          - Declaration: \`data_type variable_name;\` (e.g., \`int age;\`)
          - Initialization: Assigning an initial value at declaration (e.g., \`int age = 30;\`) or later (\`age = 30;\`).
          - Naming Conventions (Identifiers): Start with a letter or underscore, followed by letters, digits, or underscores. Case-sensitive. Avoid keywords.
        - **Fundamental Data Types:**
          - **\`int\`**: Integers (whole numbers, e.g., 5, -10). Size typically 2 or 4 bytes.
          - **\`float\`**: Single-precision floating-point numbers (numbers with decimals, e.g., 3.14, -0.5). Size typically 4 bytes.
          - **\`double\`**: Double-precision floating-point numbers (more precision than float). Size typically 8 bytes.
          - **\`char\`**: Single characters (e.g., 'a', '$', '7'). Stored as integer ASCII values. Size typically 1 byte.
          - **\`void\`**: Represents the absence of type. Used for functions that return nothing or as a generic pointer.
        - **Type Modifiers:**
          - **\`short\`**, **\`long\`**: Modify the size of \`int\` and \`double\` (e.g., \`long int\`, \`long double\`).
          - **\`signed\`**, **\`unsigned\`**: Determine if a data type can hold negative values (\`signed\`, default for int/char) or only non-negative values (\`unsigned\`).
        - **Constants:** Values that do not change during program execution.
          - **\`const\` keyword:** \`const float PI = 3.14159f;\` (Typed constant)
          - **\`#define\` preprocessor directive:** \`#define PI 3.14159\` (Symbolic constant, text replacement)

        ### Lecture 3: Basic Input and Output
        - **Output with \`printf()\`:**
          - Prints formatted output to the console.
          - Syntax: \`printf("format string", arg1, arg2, ...);\`
          - **Format Specifiers:**
            - \`%d\` or \`%i\` for integers (\`int\`)
            - \`%f\` for floating-point numbers (\`float\`, \`double\`)
            - \`%c\` for characters (\`char\`)
            - \`%s\` for strings (character arrays, covered later)
            - \`%p\` for pointers (addresses)
          - Example: \`int num = 10; printf("Number is: %d\\n", num);\`
        - **Input with \`scanf()\`:**
          - Reads formatted input from the console.
          - Syntax: \`scanf("format string", &var1, &var2, ...);\`
          - **Important:** Use the address-of operator (\`&\`) before variable names to pass their memory addresses.
          - Example: \`int age; printf("Enter your age: "); scanf("%d", &age);\`
          - Potential issues: Buffer overflows, input mismatches.

        ### Lecture 4: Operators in C (Part 1)
        - **Arithmetic Operators:** \`+\` (addition), \`-\` (subtraction), \`*\` (multiplication), \`/\` (division), \`%\` (modulus - remainder).
          - Integer division truncates the decimal part. \`5 / 2\` is \`2\`.
          - Modulus operator works only with integers.
        - **Relational Operators:** Used for comparisons, result in 1 (true) or 0 (false).
          - \`==\` (equal to)
          - \`!=\` (not equal to)
          - \`>\` (greater than)
          - \`<\` (less than)
          - \`>=\` (greater than or equal to)
          - \`<=\` (less than or equal to)
        - **Logical Operators:** Combine or modify logical expressions.
          - \`&&\` (logical AND): True if both operands are true.
          - \`||\` (logical OR): True if at least one operand is true.
          - \`!\` (logical NOT): Inverts the truth value of its operand.
          - Short-circuit evaluation: For \`&&\`, if the first operand is false, the second is not evaluated. For \`||\`, if the first is true, the second is not evaluated.

        ### Lecture 5: Operators in C (Part 2)
        - **Assignment Operators:** \`=\` (simple assignment).
          - Compound assignment: \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` (e.g., \`x += 5;\` is \`x = x + 5;\`).
        - **Increment and Decrement Operators:** \`++\` (increment by 1), \`--\` (decrement by 1).
          - Prefix: \`++x\` (increment, then use value).
          - Postfix: \`x++\` (use value, then increment).
        - **Conditional (Ternary) Operator:** \`condition ? expression1 : expression2;\`
          - If \`condition\` is true, \`expression1\` is evaluated; otherwise, \`expression2\` is evaluated.
          - Example: \`int max = (a > b) ? a : b;\`
        - **\`sizeof\` Operator:** Returns the size (in bytes) of a data type or a variable.
          - \`sizeof(int)\`, \`sizeof(variableName)\`.
        - **Bitwise Operators:** Operate on individual bits of data.
          - \`&\` (bitwise AND), \`|\` (bitwise OR), \`^\` (bitwise XOR)
          - \`~\` (bitwise NOT - one's complement)
          - \`<<\` (left shift), \`>>\` (right shift)
        - **Operator Precedence and Associativity:** Rules that determine the order in which operators are evaluated in an expression. Use parentheses \`()\` to override default precedence or for clarity.

        **Practice:**
        1. Write a C program to take two integers as input, calculate their sum, product, and quotient, and print the results.
        2. Write a program to convert temperature from Celsius to Fahrenheit. Formula: F = (C * 9/5) + 32.
        3. Explore the sizes of different data types on your system using \`sizeof\`.
        4. Write a program that uses relational and logical operators to check if a number entered by the user is within a specific range (e.g., 1 to 100).`,
        videoUrl: 'https://www.youtube.com/embed/KJgsSFOSQv0',
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module5_2',
        title: 'Control Flow and Functions',
        description: 'Learn about decision-making statements, looping constructs, and how to write modular code using functions in C.',
        content: `### Lecture 1: Decision Making - Conditional Statements
        - **\`if\` statement:** Executes a block of code if a condition is true.
          \`\`\`c
          if (condition) {
              // statements to execute if condition is true
          }
          \`\`\`
        - **\`if...else\` statement:** Executes one block of code if the condition is true and another block if the condition is false.
          \`\`\`c
          if (condition) {
              // statements for true case
          } else {
              // statements for false case
          }
          \`\`\`
        - **Nested \`if...else\`:** An \`if\` or \`else\` block can contain another \`if...else\` statement.
        - **\`else if\` Ladder (Cascaded \`if\`):** Used to choose one block of code from multiple conditions.
          \`\`\`c
          if (condition1) {
              // statements for condition1
          } else if (condition2) {
              // statements for condition2
          } else {
              // statements if no conditions are met
          }
          \`\`\`
        - **\`switch\` statement:** An alternative to long \`else if\` ladders for checking a variable against multiple constant integer or character values.
          \`\`\`c
          switch (expression) {
              case constant1:
                  // statements
                  break; // Important to prevent fall-through
              case constant2:
                  // statements
                  break;
              default: // Optional: if no case matches
                  // statements
          }
          \`\`\`
        - **\`goto\` statement:** (Generally discouraged as it can lead to unstructured code - "spaghetti code"). Transfers control unconditionally to a labeled statement.

        ### Lecture 2: Looping Constructs (Iteration)
        - **\`for\` loop:** Used when the number of iterations is known or can be determined beforehand.
          - Syntax: \`for (initialization; condition; increment/decrement) { /* loop body */ }\`
          - Example: \`for (int i = 0; i < 5; i++) { printf("%d\\n", i); }\`
        - **\`while\` loop:** Used when the number of iterations is not known beforehand; loop continues as long as the condition is true. (Entry-controlled loop).
          - Syntax: \`while (condition) { /* loop body */ }\`
          - Example: \`int i = 0; while (i < 5) { printf("%d\\n", i); i++; }\`
        - **\`do...while\` loop:** Similar to \`while\`, but the loop body is executed at least once before the condition is checked. (Exit-controlled loop).
          - Syntax: \`do { /* loop body */ } while (condition);\`
          - Example: \`int i = 0; do { printf("%d\\n", i); i++; } while (i < 0);\` (Prints 0 once)
        - **\`break\` statement:** Terminates the innermost loop (\`for\`, \`while\`, \`do...while\`) or \`switch\` statement immediately.
        - **\`continue\` statement:** Skips the current iteration of the loop and proceeds to the next iteration.
        - **Nested loops:** A loop inside another loop.

        ### Lecture 3: Introduction to Functions in C
        - **What is a function?** A self-contained block of statements that performs a specific task.
        - **Advantages of using functions:**
          - Modularity: Breaks down complex problems into smaller, manageable parts.
          - Reusability: Write code once and use it multiple times.
          - Readability: Makes code easier to understand and maintain.
          - Abstraction: Hides implementation details.
        - **Function Components:**
          - **Function Declaration (Prototype):** Tells the compiler about the function's name, return type, and parameters. Usually placed before \`main()\` or in a header file.
            Syntax: \`return_type function_name(parameter_list);\`
            Example: \`int add(int a, int b);\`
          - **Function Definition:** Provides the actual body of the function.
            Syntax:
            \`\`\`c
            return_type function_name(parameter_list) {
                // function body - statements
                return value; // if return_type is not void
            }
            \`\`\`
            Example: \`int add(int a, int b) { return a + b; }\`
          - **Function Call:** Invokes the function to execute its code.
            Example: \`int sum = add(10, 20);\`

        ### Lecture 4: Function Parameters and Return Values
        - **Parameters (Formal Parameters):** Variables listed in the function definition.
        - **Arguments (Actual Parameters):** Values passed to the function when it is called.
        - **Call by Value:** The default mechanism in C. A copy of the argument's value is passed to the function. Changes made to the parameter inside the function do not affect the original argument.
        - **Return Values:** A function can return a single value to the caller using the \`return\` statement. The data type of the returned value must match the function's declared \`return_type\`.
        - If a function doesn't return a value, its \`return_type\` is \`void\`. A \`void\` function can still use \`return;\` without a value to exit early.

        ### Lecture 5: Recursion
        - **Definition:** A function that calls itself, either directly or indirectly.
        - **Base Case:** A condition that stops the recursion (essential to prevent infinite recursion and stack overflow).
        - **Recursive Step:** The part of the function that performs the recursion.
        - Example: Factorial calculation.
          \`\`\`c
          int factorial(int n) {
              if (n == 0 || n == 1) { // Base case
                  return 1;
              } else { // Recursive step
                  return n * factorial(n - 1);
              }
          }
          \`\`\`
        - Pros: Elegant solutions for problems that are naturally recursive (e.g., tree traversals, some mathematical functions).
        - Cons: Can be less efficient (due to function call overhead) and harder to debug than iterative solutions for some problems. Can lead to stack overflow if recursion is too deep.

        ### Lecture 6: Storage Classes
        - Determine the scope, lifetime, and storage location of variables.
        - **\`auto\` (Automatic):** Default for local variables declared inside a function. Stored on the stack. Lifetime is within the block they are defined.
        - **\`extern\` (External):** Used to declare a global variable that is defined elsewhere (often in another file). Extends visibility.
        - **\`static\`:**
          - **Static Local Variables:** Retain their value between function calls. Stored in static memory. Lifetime is the entire program execution. Scope is local to the function.
          - **Static Global Variables:** Scope is limited to the file in which they are declared.
        - **\`register\`:** Suggests to the compiler that the variable should be stored in a CPU register for faster access. Compiler may ignore this hint. Cannot take the address (\`&\`) of a register variable.

        **Practice:**
        1. Write a C program to find the largest of three numbers using \`if...else if...else\`.
        2. Write a program to print the multiplication table of a number entered by the user using a \`for\` loop.
        3. Create a function that calculates the area of a circle and returns it. Call this function from \`main()\`.
        4. Write a recursive function to calculate the sum of the first N natural numbers.
        5. Experiment with static local variables to count how many times a function has been called.`,
        prerequisites: ['module5_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module5_3',
        title: 'Arrays and Strings in C',
        description: 'Learn to work with arrays for storing collections of similar data types and understand how strings are represented and manipulated as character arrays in C.',
        content: `Arrays allow you to store multiple items of the same data type under a single variable name. Strings in C are a special kind of character array.

        ### Lecture 1: Introduction to Arrays
        - **Definition:** An array is a fixed-size, sequential collection of elements of the same data type.
        - **Declaration:** \`data_type array_name[array_size];\`
          Example: \`int numbers[10];\` (an array named 'numbers' that can hold 10 integers)
        - **Initialization:**
          - At declaration: \`int marks[5] = {90, 85, 78, 92, 88};\`
          - Partial initialization: \`int data[5] = {1, 2};\` (remaining elements initialized to 0 for static/global arrays, garbage for auto arrays)
          - Size can be omitted if initialized at declaration: \`int values[] = {10, 20, 30};\` (compiler determines size)
        - **Accessing Array Elements:** Using an index (subscript), which starts from 0.
          - \`array_name[index]\`
          - Example: \`numbers[0]\` (first element), \`numbers[9]\` (last element for an array of size 10).
        - **Memory Representation:** Array elements are stored in contiguous memory locations.

        ### Lecture 2: Processing Arrays
        - Iterating through arrays using loops (typically \`for\` loops).
        - Reading data into an array.
        - Printing array elements.
        - Finding sum, average, max, min in an array.
        - **Important Note:** C does not perform bounds checking for arrays. Accessing an element outside the valid index range (e.g., \`numbers[10]\` for an array of size 10) leads to undefined behavior (can corrupt data or crash the program).

        ### Lecture 3: Multidimensional Arrays
        - Arrays of arrays. Most common is the 2D array (matrix/table).
        - **Declaration:** \`data_type array_name[rows][columns];\`
          Example: \`int matrix[3][4];\` (a 3x4 matrix)
        - **Initialization:**
          \`\`\`c
          int table[2][3] = {
              {1, 2, 3},  // row 0
              {4, 5, 6}   // row 1
          };
          \`\`\`
        - **Accessing Elements:** \`array_name[rowIndex][columnIndex]\`
          Example: \`matrix[1][2]\`
        - Processing 2D arrays using nested loops.

        ### Lecture 4: Introduction to Strings in C
        - **Strings as Character Arrays:** In C, a string is an array of characters terminated by a null character \`'\\0'\`.
        - **Declaration and Initialization:**
          - \`char str[20];\` (can hold up to 19 characters + null terminator)
          - \`char greeting[] = "Hello";\` (compiler adds \`'\\0'\` automatically, size is 6)
          - \`char name[10] = {'J', 'o', 'h', 'n', '\\0'};\`
        - The null terminator \`'\\0'\` is crucial for string functions to know where the string ends.

        ### Lecture 5: Reading and Writing Strings
        - **Using \`printf()\` with \`%s\`:**
          \`char city[] = "London"; printf("City: %s\\n", city);\`
        - **Using \`scanf()\` with \`%s\`:**
          \`char name[50]; printf("Enter name: "); scanf("%s", name);\`
          - **Caution:** \`scanf("%s", ...)\` reads until the first whitespace character. It can also cause buffer overflows if the input string is larger than the array.
        - **Using \`gets()\` (Dangerous - Avoid):** Reads a line of text, including spaces, until a newline. Prone to buffer overflows. **Do not use \`gets()\`**.
        - **Using \`fgets()\` (Safer):** Reads a line of text, up to a specified number of characters or until a newline. Safer alternative to \`gets()\`.
          \`char line[100]; fgets(line, sizeof(line), stdin);\` (\`stdin\` for standard input)
          \`fgets\` includes the newline character if it fits, which might need to be removed.
        - **Using \`puts()\`:** Prints a string followed by a newline.
          \`puts(city);\`

        ### Lecture 6: Common String Manipulation Functions (from \`<string.h>\`)
        - Include the header file: \`#include <string.h>\`
        - **\`strlen(str)\`:** Returns the length of the string (excluding the null terminator).
        - **\`strcpy(dest, src)\`:** Copies string \`src\` to \`dest\` (including \`'\\0'\`). Potentially unsafe if \`dest\` is too small.
        - **\`strncpy(dest, src, n)\`:** Safer version, copies at most \`n\` characters. May not null-terminate if \`src\` length is >= \`n\`.
        - **\`strcat(dest, src)\`:** Appends string \`src\` to the end of \`dest\`. \`dest\` must have enough space.
        - **\`strncat(dest, src, n)\`:** Appends at most \`n\` characters from \`src\` to \`dest\`, plus a null terminator.
        - **\`strcmp(str1, str2)\`:** Compares two strings lexicographically.
          - Returns 0 if \`str1 == str2\`.
          - Returns < 0 if \`str1 < str2\`.
          - Returns > 0 if \`str1 > str2\`.
        - **\`strchr(str, ch)\`:** Finds the first occurrence of character \`ch\` in string \`str\`. Returns a pointer to it or NULL.
        - **\`strstr(haystack, needle)\`:** Finds the first occurrence of string \`needle\` in string \`haystack\`. Returns a pointer to it or NULL.

        **Practice:**
        1. Write a program to read 5 integers into an array and print them in reverse order.
        2. Create a 2D array to store a 3x3 matrix, read values from the user, and print the matrix.
        3. Write a program to read a string from the user and count the number of vowels in it.
        4. Implement a function that checks if a given string is a palindrome.
        5. Use string functions to concatenate two strings entered by the user.`,
        prerequisites: ['module5_2'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module5_4',
        title: 'Pointers in C',
        description: 'Understand the powerful concept of pointers, how to declare and use them, pointer arithmetic, and their relationship with arrays and functions.',
        content: `Pointers are one of the most powerful and distinctive features of C. They allow for direct memory manipulation and are essential for many advanced programming tasks.

        ### Lecture 1: Introduction to Pointers
        - **What is a Pointer?** A pointer is a variable that stores the memory address of another variable.
        - **Memory Addresses:** Every variable in C has a memory address.
        - **Declaring Pointers:** \`data_type *pointer_name;\`
          - The \`data_type\` specifies the type of the variable whose address the pointer will hold.
          - The asterisk \`*\` indicates that \`pointer_name\` is a pointer.
          - Examples: \`int *p_num;\` (pointer to an integer), \`char *p_char;\` (pointer to a character).
        - **The Address-of Operator (\`&\`):** Returns the memory address of a variable.
          \`int num = 10; p_num = &num;\` (p_num now holds the address of num)
        - **The Dereference Operator (\`*\`) (Indirection Operator):** Accesses the value stored at the address pointed to by a pointer.
          \`printf("Value of num: %d\\n", *p_num);\` (Prints 10)
          \`*p_num = 20;\` (Changes the value of \`num\` to 20 through the pointer)
        - **Null Pointers:** A pointer that does not point to any valid memory location. Initialized with \`NULL\` (a macro usually defined as \`(void*)0\`). Good practice to initialize pointers to NULL if not pointing to a valid address.
          \`int *ptr = NULL;\`

        ### Lecture 2: Pointer Arithmetic
        - When an arithmetic operation is performed on a pointer, it is automatically scaled by the size of the data type it points to.
        - **Incrementing/Decrementing Pointers:**
          - \`ptr++\` moves the pointer to the next memory location of its base type (e.g., if \`ptr\` is an \`int *\`, \`ptr++\` moves it forward by \`sizeof(int)\` bytes).
          - \`ptr--\` moves it backward.
        - **Adding/Subtracting an Integer to/from a Pointer:**
          - \`ptr + n\` results in an address \`n * sizeof(base_type)\` bytes beyond \`ptr\`.
        - **Subtracting Two Pointers (of the same type):** Gives the number of elements of that type between the two addresses.
        - **Comparison of Pointers:** Pointers can be compared using relational operators (\`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`), typically used for pointers pointing to elements within the same array.
        - **Void Pointers (\`void *\`):** A generic pointer that can point to any data type. Cannot be dereferenced directly; must be cast to a specific type first. Useful for writing generic functions.

        ### Lecture 3: Pointers and Arrays
        - **Relationship:** An array name, in most contexts, decays into a pointer to its first element.
          \`int arr[5] = {1, 2, 3, 4, 5};\`
          \`int *ptr = arr;\` (is equivalent to \`int *ptr = &arr[0];\`)
        - **Accessing Array Elements using Pointers:**
          - \`*(arr + i)\` is equivalent to \`arr[i]\`.
          - \`*(ptr + i)\` is equivalent to \`ptr[i]\`.
        - Iterating through an array using a pointer:
          \`\`\`c
          int *p;
          for (p = arr; p < arr + 5; p++) {
              printf("%d ", *p);
          }
          \`\`\`

        ### Lecture 4: Pointers and Strings (Character Arrays)
        - A string literal (e.g., \`"Hello"\`) is treated as a pointer to its first character (often stored in a read-only memory section).
        - \`char *str_ptr = "World";\` (str_ptr points to 'W'. Modifying string literals through such pointers leads to undefined behavior).
        - Contrast with \`char char_array[] = "World";\` (char_array is an array, its content can be modified).
        - Using pointers to iterate through strings.

        ### Lecture 5: Pointers and Functions
        - **Passing Pointers to Functions (Call by Reference):**
          - Allows a function to modify the original variable passed as an argument.
          - Example: A swap function.
            \`\`\`c
            void swap(int *a, int *b) {
                int temp = *a;
                *a = *b;
                *b = temp;
            }
            // In main: swap(&x, &y);
            \`\`\`
        - **Functions Returning Pointers:** A function can return a pointer.
          - Be careful not to return a pointer to a local variable of the function, as it will go out of scope. Return pointers to static local variables, dynamically allocated memory, or parameters passed in.

        ### Lecture 6: Array of Pointers
        - An array whose elements are pointers.
        - Example: An array of strings (where each string is a character pointer).
          \`char *names[] = {"Alice", "Bob", "Charlie"};\`

        ### Lecture 7: Pointer to Pointer (Double Pointer)
        - A pointer that stores the address of another pointer.
        - Declaration: \`data_type **pptr;\`
          \`int x = 10; int *ptr = &x; int **pptr = &ptr;\`
          \`*pptr\` gives the value of \`ptr\` (address of \`x\`).
          \`**pptr\` gives the value of \`x\` (10).
        - Use cases: Modifying a pointer inside a function, dynamic allocation of 2D arrays.

        ### Lecture 8: Dynamic Memory Allocation (from \`<stdlib.h>\`)
        - Allocating memory at runtime from the heap.
        - **\`malloc(size_t size)\`:** Allocates a block of \`size\` bytes. Returns a \`void*\` to the beginning of the block, or NULL if allocation fails. Memory is not initialized.
          \`int *arr = (int*) malloc(5 * sizeof(int));\`
        - **\`calloc(size_t num, size_t size)\`:** Allocates memory for an array of \`num\` elements, each of \`size\` bytes. Initializes allocated memory to zero. Returns \`void*\`.
        - **\`realloc(void *ptr, size_t new_size)\`:** Changes the size of the memory block pointed to by \`ptr\`.
        - **\`free(void *ptr)\`:** Deallocates the memory previously allocated by \`malloc\`, \`calloc\`, or \`realloc\`. Essential to prevent memory leaks.
        - Always check if \`malloc\`/\`calloc\` return NULL.

        **Practice:**
        1. Write a program that declares an integer, a float, and a char. Declare pointers to each, assign addresses, and print both the addresses and the values using pointers.
        2. Implement a function that takes an array and its size as input and uses pointers to find the sum of its elements.
        3. Write a function that swaps two float numbers using pointers.
        4. Dynamically allocate memory for an array of N integers (N entered by user), read values, print them, and then free the memory.
        5. Create an array of character pointers to store 3 names and print them.`,
        prerequisites: ['module5_3'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200.png',
      },
      {
        id: 'module5_5',
        title: 'Structures and Unions in C',
        description: 'Learn about user-defined data types like structures for grouping related data items and unions for storing different data types in the same memory location.',
        content: `Structures and unions allow you to create custom data types to better organize complex data.

        ### Lecture 1: Introduction to Structures
        - **What is a Structure?** A user-defined data type in C that allows you to group items of possibly different data types under a single name.
        - **Defining a Structure:** Using the \`struct\` keyword.
          \`\`\`c
          struct Student {
              char name[50];
              int rollNumber;
              float marks;
          }; // Don't forget the semicolon
          \`\`\`
        - **Declaring Structure Variables:**
          - \`struct Student s1, s2;\`
          - Can also be done with definition:
            \`\`\`c
            struct Point {
                int x;
                int y;
            } p1, p2;
            \`\`\`
        - **Accessing Structure Members:** Using the dot operator (\`.\`).
          \`s1.rollNumber = 101; strcpy(s1.name, "Alice"); s1.marks = 85.5f;\`
        - **Initializing Structures:**
          - \`struct Student s3 = {"Bob", 102, 90.0f};\` (Order matters)
          - Designated initializers (C99+): \`struct Student s4 = {.name = "Charlie", .marks = 75.5f, .rollNumber = 103};\`

        ### Lecture 2: Arrays of Structures
        - You can create an array where each element is a structure.
        - Declaration: \`struct Student class_record[60];\`
        - Accessing: \`class_record[0].rollNumber = 1;\`
        - Useful for managing records of multiple entities.

        ### Lecture 3: Pointers to Structures
        - Declaring a pointer to a structure: \`struct Student *ptr_s;\`
        - Assigning address: \`ptr_s = &s1;\`
        - **Accessing Members using Pointers:**
          - Using dereference and dot operator: \`(*ptr_s).rollNumber\` (Parentheses are important due to operator precedence).
          - Using the arrow operator (\`->\`) (more common and readable): \`ptr_s->rollNumber\`
        - Pointers to structures are very useful for dynamic memory allocation of structures and for passing structures to functions efficiently.

        ### Lecture 4: Structures and Functions
        - **Passing Structure Members to Functions:** Individual members can be passed like regular variables.
        - **Passing Entire Structures to Functions (Call by Value):** A copy of the entire structure is passed. Changes inside the function don't affect the original. Can be inefficient for large structures.
        - **Passing Pointers to Structures to Functions (Call by Reference):** More efficient. Allows the function to modify the original structure.
          \`\`\`c
          void printStudent(struct Student *s_ptr) {
              printf("Name: %s\\n", s_ptr->name);
              printf("Roll: %d\\n", s_ptr->rollNumber);
          }
          // Call: printStudent(&s1);
          \`\`\`
        - **Functions Returning Structures or Pointers to Structures.**

        ### Lecture 5: Self-Referential Structures
        - A structure that contains a member which is a pointer to the same structure type.
        - Essential for creating linked data structures like linked lists, trees, etc.
          \`\`\`c
          struct Node {
              int data;
              struct Node *next; // Pointer to another Node
          };
          \`\`\`

        ### Lecture 6: Typedef for Structures
        - Using \`typedef\` to create an alias (a new name) for a structure type, making declarations simpler.
          \`\`\`c
          typedef struct Point {
              int x;
              int y;
          } Point_t; // Point_t is now an alias for "struct Point"

          // Now you can declare as:
          Point_t p1, p2;
          \`\`\`
        - Common practice in C programming.

        ### Lecture 7: Introduction to Unions
        - **What is a Union?** A user-defined data type where all members share the same memory location.
        - Only one member of the union can hold a value at any given time.
        - The size of a union is the size of its largest member.
        - **Defining a Union:** Using the \`union\` keyword.
          \`\`\`c
          union Data {
              int i;
              float f;
              char str[20];
          };
          \`\`\`
        - **Declaring Union Variables and Accessing Members:** Similar to structures (using \`.\` or \`->\`).
          \`union Data data_item; data_item.i = 10; printf("%d\\n", data_item.i);\`
          \`data_item.f = 220.5f; printf("%f\\n", data_item.f);\` (Now \`data_item.i\` would hold garbage or part of the float's representation).
        - **Use Cases:** When you need to store one of several possible types in a single memory location, saving memory (e.g., interpreting the same data in different ways, data packets).

        ### Lecture 8: Bit-Fields in Structures
        - Allows you to specify the width of structure members in bits.
        - Useful for memory-constrained environments or when dealing with hardware registers.
          \`\`\`c
          struct Flags {
              unsigned int isActive : 1; // 1 bit for isActive
              unsigned int isVisible : 1; // 1 bit for isVisible
              unsigned int mode : 2;      // 2 bits for mode (0-3)
          };
          \`\`\`
        - Bit-fields have implementation-defined aspects and can affect portability.

        **Practice:**
        1. Define a structure to store information about a book (title, author, ISBN, price). Declare a variable of this type, initialize it, and print its details.
        2. Create an array of 3 Book structures, read data for them, and print the details of the book with the highest price.
        3. Write a function that takes a pointer to a Book structure and prints its details.
        4. Define a union that can store an integer, a float, or a character. Write a program to demonstrate its usage.
        5. Explore how \`typedef\` can simplify structure declarations.`,
        prerequisites: ['module5_4'],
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
  enrolledCourseIds: ['course1', 'course2'], // User is enrolled in these courses by default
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
    enrolledCourseIds: [], // New users start with no enrollments
  };
};

// Ensure this is a deep copy for client-side initialization to avoid shared state issues.
export const initialMockUserForClient: User = JSON.parse(JSON.stringify(mockUser));
