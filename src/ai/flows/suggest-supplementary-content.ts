
'use server';
/**
 * @fileOverview Provides AI-driven supplementary content suggestions based on quiz performance,
 * including video recommendations and mistake analysis.
 *
 * - suggestSupplementaryContent - A function that suggests learning resources or topics.
 * - SuggestSupplementaryContentInput - The input type for the function.
 * - SuggestSupplementaryContentOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSupplementaryContentInputSchema = z.object({
  moduleTitle: z.string().describe('The title of the module the learner just completed a quiz for.'),
  moduleContentSummary: z.string().describe('A brief summary of the module content. Keep this concise, focusing on key concepts covered.'),
  quizScore: z.number().min(0).max(100).describe('The learner\'s percentage score on the quiz (0-100).'),
  moduleVideoUrls: z.array(z.string().url()).optional().describe('An array of URLs for video lectures available for this module. Suggest these if relevant for higher scores.'),
  incorrectlyAnsweredQuestions: z.array(
    z.object({
      questionText: z.string().describe("The text of the question."),
      userAnswer: z.string().describe("The answer selected by the user."),
      correctAnswer: z.string().describe("The correct answer text."),
      explanationForCorrect: z.string().optional().describe("The explanation for why the correct answer is right.")
    })
  ).optional().describe('Details of questions the user answered incorrectly, if any. Use this to provide a mistakeAnalysis.')
});
export type SuggestSupplementaryContentInput = z.infer<typeof SuggestSupplementaryContentInputSchema>;

const SuggestSupplementaryContentOutputSchema = z.object({
  suggestionType: z.enum(['review_basics', 'focused_practice', 'advanced_topic', 'external_resource', 'module_video'])
    .describe('The category of suggestion: review basic concepts, focus on practicing specific areas, explore an advanced topic, seek external resources (like articles), or watch a specific module video.'),
  suggestedTopic: z.string().describe('A concise description of the suggested topic or area to focus on (e.g., "Key concepts of HTML structure", "Advanced CSS Flexbox techniques").'),
  reasoning: z.string().describe('A brief explanation for why this suggestion is being made based on the quiz score and module content.'),
  suggestedAction: z.string().describe('A concrete action the learner can take (e.g., "Re-read the section on HTML tags in the module.", "Watch the module video: https://youtube.com/embed/example", "Search for video lectures on advanced JavaScript asynchronous patterns."). This should be general if a specific video is embedded via suggestedVideoUrl.'),
  suggestedVideoUrl: z.string().url().optional().describe('A specific video URL from the module\'s own list, suggested for direct viewing if applicable. If this is populated, the suggestedAction should be more general.'),
  mistakeAnalysis: z.string().optional().describe('A brief analysis of common mistakes or misunderstood concepts based on the user\'s incorrect answers. This should be constructive and concise, focusing on patterns if possible. Maximum 2-3 sentences.')
});
export type SuggestSupplementaryContentOutput = z.infer<typeof SuggestSupplementaryContentOutputSchema>;

export async function suggestSupplementaryContent(input: SuggestSupplementaryContentInput): Promise<SuggestSupplementaryContentOutput> {
  return suggestSupplementaryContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSupplementaryContentPrompt',
  input: {schema: SuggestSupplementaryContentInputSchema},
  output: {schema: SuggestSupplementaryContentOutputSchema},
  prompt: `You are an AI Learning Assistant. A learner has just completed a quiz for the module titled "{{moduleTitle}}".
Module Content Summary: {{{moduleContentSummary}}}
Learner's Quiz Score: {{quizScore}}%
{{#if moduleVideoUrls}}Available module videos for consideration:
{{#each moduleVideoUrls}} - {{{this}}}
{{/each}}{{/if}}
{{#if incorrectlyAnsweredQuestions}}
Incorrectly Answered Questions:
{{#each incorrectlyAnsweredQuestions}}
- Question: "{{questionText}}"
  Your Answer: "{{userAnswer}}"
  Correct Answer: "{{correctAnswer}}"
  {{#if explanationForCorrect}}Explanation for Correct: "{{explanationForCorrect}}"{{/if}}
{{/each}}
Based on these incorrect answers, provide a concise "mistakeAnalysis" (2-3 sentences) focusing on patterns or misunderstood concepts. Be constructive.
{{else}}
No specific incorrect answers provided for detailed analysis.
{{/if}}

Based on their score, the module's content, and any incorrect answers, provide a helpful supplementary content suggestion and a mistake analysis if applicable.

- If the score is low (e.g., below 50%):
    - Set "suggestionType" to 'review_basics'.
    - The "suggestedTopic" should focus on fundamental concepts from the module.
    - The "suggestedAction" should encourage re-reading parts of the module or seeking foundational explanations for key terms.
    - "suggestedVideoUrl" should be null.
- If the score is moderate (e.g., 50% to 75%):
    - Set "suggestionType" to 'focused_practice'.
    - The "suggestedTopic" should identify specific areas they might have struggled with.
    - The "suggestedAction" could involve specific exercises related to concepts in the summary or looking up examples.
    - "suggestedVideoUrl" should be null.
- If the score is high (e.g., above 75%):
    - **If "moduleVideoUrls" are listed and not empty:**
        - Your primary task is to select THE MOST RELEVANT video from that list to recommend, considering the module's content summary and any mistake patterns.
        - If a relevant video is chosen from the list, set "suggestionType" to 'module_video'.
        - Populate "suggestedVideoUrl" with the URL of THE CHOSEN video from the `moduleVideoUrls` list.
        - The "suggestedTopic" MUST relate to the content of the video you selected (e.g., "Explore [Video Topic] in more detail via the video below").
        - The "reasoning" should explain that because the learner performed well, this specific video can help them deepen their understanding or see practical applications.
        - The "suggestedAction" should be a general encouragement, like "Watch the recommended video to explore this topic further."
    - **Otherwise (if no "moduleVideoUrls" are available, or none from the list seem relevant for advanced exploration):**
        - Set "suggestionType" to 'advanced_topic' or 'external_resource'.
        - The "suggestedTopic" should be an advanced topic related to the module content summary (e.g., "Advanced Applications of {{moduleTitle}}").
        - The "reasoning" should encourage exploring advanced concepts due to the high score.
        - The "suggestedAction" should be a specific search query or type of resource, like "Search for articles on 'Advanced applications of {{moduleTitle}}'" or "Find video lectures on 'Advanced [Specific Concept from Module Content Summary]'".
        - "suggestedVideoUrl" should be null.

Provide a clear "suggestedTopic", "reasoning", and "suggestedAction". Be encouraging and constructive.
Keep your suggestions concise and directly related to the module content summary and score.
If "incorrectlyAnsweredQuestions" were provided, ensure "mistakeAnalysis" is populated with a constructive, brief summary of potential misunderstandings.
Output the suggestion in JSON format according to the provided schema.
`,
});

const suggestSupplementaryContentFlow = ai.defineFlow(
  {
    name: 'suggestSupplementaryContentFlow',
    inputSchema: SuggestSupplementaryContentInputSchema,
    outputSchema: SuggestSupplementaryContentOutputSchema,
  },
  async input => {
    // Content summary is already prepared by QuizPlayer and passed in moduleContentSummary
    const {output} = await prompt(input);
    return output!;
  }
);

