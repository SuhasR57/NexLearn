
import type { Course, Module, User } from '@/lib/types';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';

const coursesData: Course[] = [
  {
    id: 'course2',
    title: 'Advanced English Grammar',
    description: 'Master complex grammar rules, refine your sentence structure, and elevate your writing skills to a professional level. Explores verb tenses, clauses, conjunctions, punctuation, and advanced stylistic choices for achieving sentence fluency and clarity.',
    imageUrl: 'https://placehold.co/600x400/3498db/ffffff?text=Grammar',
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
        videoUrls: [
          'https://www.youtube.com/embed/a_mX-Gk2u4I',
          'https://www.youtube.com/embed/IVyWnAPmX-c',
          'https://www.youtube.com/embed/0uW1G02w_jA'
        ],
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200/3498db/ffffff?text=Tenses',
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
        videoUrls: [
          'https://www.youtube.com/embed/Lnou3V9r1Gg',
          'https://www.youtube.com/embed/SOkHXn35E54'
        ],
        prerequisites: ['module2_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/3498db/ffffff?text=Clauses',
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
        videoUrls: [
          'https://www.youtube.com/embed/mdoCM05jm38',
          'https://www.youtube.com/embed/LdJeyrCf5lY'
        ],
        prerequisites: ['module2_2'],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200/3498db/ffffff?text=Punctuation',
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
        videoUrls: [
          'https://www.youtube.com/embed/YS8q382ST00',
          'https://www.youtube.com/embed/Rgh4o3lL84Q'
        ],
        prerequisites: ['module2_3'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/3498db/ffffff?text=Stylistics',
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
        videoUrls: [
          'https://www.youtube.com/embed/KFX92QBrH8k',
          'https://www.youtube.com/embed/WEtRoZ5MypA'
        ],
        prerequisites: ['module2_4'],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200/3498db/ffffff?text=Editing',
      },
    ],
  },
  {
    id: 'course3',
    title: 'Database Management Systems',
    description: 'Explore the core concepts of database management, including relational models, SQL, normalization, transaction management, and an introduction to NoSQL databases. Essential for developers and data analysts.',
    imageUrl: 'https://placehold.co/600x400/2ecc71/ffffff?text=Databases',
    category: 'Computer Science',
    openStaxBookUrl: 'https://openstax.org/books/computer-science/pages/1-introduction',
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
        videoUrls: [
          'https://www.youtube.com/embed/wR0jg0eagdU',
          'https://www.youtube.com/embed/HXV3zeQKqGY'
        ],
        prerequisites: [],
        estimatedTime: '2 hours',
        imageUrl: 'https://placehold.co/300x200/2ecc71/ffffff?text=Intro+DB',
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
        videoUrls: [
          'https://www.youtube.com/embed/9300IOpGURM',
          'https://www.youtube.com/embed/D_vMYgP--3Q'
        ],
        prerequisites: ['module3_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/2ecc71/ffffff?text=Adv+SQL',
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
        videoUrls: [
          'https://www.youtube.com/embed/BGMw2SBNoXk',
          'https://www.youtube.com/embed/J-drtsuSg0E',
          'https://www.youtube.com/embed/5y9xFi39v4Y'
        ],
        prerequisites: ['module3_2'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200/2ecc71/ffffff?text=Normalization',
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
        videoUrls: [
          'https://www.youtube.com/embed/xPq18gDcY8c',
          'https://www.youtube.com/embed/plTRc9mN_XQ'
        ],
        prerequisites: ['module3_3'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200/2ecc71/ffffff?text=ACID',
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
        videoUrls: [
          'https://www.youtube.com/embed/qI_g0GqQI_o',
          'https://www.youtube.com/embed/0Pq8nL8nK2s'
        ],
        prerequisites: ['module3_4'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/2ecc71/ffffff?text=NoSQL',
      },
    ],
  },
  {
    id: 'course4',
    title: 'Operating Systems Concepts',
    description: 'Learn the fundamental principles of operating systems, including process management, memory management, file systems, I/O, and concurrency.',
    imageUrl: 'https://placehold.co/600x400/9b59b6/ffffff?text=OS',
    category: 'Computer Science',
    openStaxBookUrl: 'https://openstax.org/books/computer-science/pages/1-introduction',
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
        videoUrls: [
          'https://www.youtube.com/embed/vBURTt97EkA',
          'https://www.youtube.com/embed/26QPDBe-NB8',
          'https://www.youtube.com/embed/7gqD26CS1uU'
        ],
        prerequisites: [],
        estimatedTime: '2.5 hours',
        imageUrl: 'https://placehold.co/300x200/9b59b6/ffffff?text=OS+Intro',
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
        videoUrls: [
          'https://www.youtube.com/embed/4hC4msiS-4k',
          'https://www.youtube.com/embed/9-s0I78wGNc'
        ],
        prerequisites: ['module4_1'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/9b59b6/ffffff?text=CPU+Scheduling',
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
        videoUrls: [
          'https://www.youtube.com/embed/0O1AbFm9kXk',
          'https://www.youtube.com/embed/1grvRmGHGzU'
        ],
        prerequisites: ['module4_2'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200/9b59b6/ffffff?text=Memory',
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
        videoUrls: [
          'https://www.youtube.com/embed/pej3gWrwApc',
          'https://www.youtube.com/embed/U00w42gIryc'
        ],
        prerequisites: ['module4_3'],
        estimatedTime: '3.5 hours',
        imageUrl: 'https://placehold.co/300x200/9b59b6/ffffff?text=File+Systems',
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
        videoUrls: [
          'https://www.youtube.com/embed/sKft2wB80N0',
          'https://www.youtube.com/embed/0ms3gWrwApc'
        ],
        prerequisites: ['module4_4'],
        estimatedTime: '3 hours',
        imageUrl: 'https://placehold.co/300x200/9b59b6/ffffff?text=I/O',
      },
    ],
  },
];

const mockUser: User = {
  id: DEFAULT_MOCK_USER_ID,
  name: 'Alex Learner',
  avatarUrl: 'https://placehold.co/100x100/7f8c8d/ffffff?text=A',
  streak: 5,
  dailyGoal: 1, // Complete 1 module/quiz
  completedToday: 0,
  completedModules: ['module2_1'], // Example: completed the first module of course 2
  performanceData: { 'module2_1': 88 }, // Scored 88 on module2_1
  dailyTimeSpent: { // Example data for the last 5 days
    '2024-07-15': 30, // 30 minutes on July 15th
    '2024-07-16': 45,
    '2024-07-17': 60,
    '2024-07-18': 25,
    '2024-07-19': 70,
  },
  enrolledCourseIds: ['course2', 'course3'], // User is enrolled in these courses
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
    const userCopy = JSON.parse(JSON.stringify(mockUser));
    // Ensure enrolledCourseIds is an array and has at least one course if courses exist
    if (!Array.isArray(userCopy.enrolledCourseIds)) {
        userCopy.enrolledCourseIds = [];
    }
    if (userCopy.enrolledCourseIds.length === 0 && coursesData.length > 0) {
        userCopy.enrolledCourseIds = [coursesData[0].id];
    }
    return userCopy;
  }
  // Basic fallback for unknown user ID
  const defaultUser: User = {
    id: userId,
    name: `User ${userId}`,
    avatarUrl: 'https://placehold.co/100x100.png',
    streak: 0,
    dailyGoal: 1,
    completedToday: 0,
    completedModules: [],
    performanceData: {},
    dailyTimeSpent: {},
    enrolledCourseIds: [],
  };
  if (coursesData.length > 0) {
    defaultUser.enrolledCourseIds = [coursesData[0].id];
  }
  return defaultUser;
};

// Ensure this is a deep copy for client-side initialization to avoid shared state issues.
export const initialMockUserForClient: User = JSON.parse(JSON.stringify(mockUser));
// Post-processing initialMockUserForClient to ensure default enrollment if needed
if (!Array.isArray(initialMockUserForClient.enrolledCourseIds)) {
    initialMockUserForClient.enrolledCourseIds = [];
}
if (initialMockUserForClient.enrolledCourseIds.length === 0 && coursesData.length > 0) {
    initialMockUserForClient.enrolledCourseIds = [coursesData[0].id];
}

    