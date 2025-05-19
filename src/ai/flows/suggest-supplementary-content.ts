
'use server';
/**
 * @fileOverview Provides AI-driven supplementary content suggestions based on quiz performance.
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
  moduleVideoUrls: z.array(z.string()).optional().describe('An array of URLs for video lectures available for this module. Suggest these if relevant for higher scores.')
});
export type SuggestSupplementaryContentInput = z.infer<typeof SuggestSupplementaryContentInputSchema>;

const SuggestSupplementaryContentOutputSchema = z.object({
  suggestionType: z.enum(['review_basics', 'focused_practice', 'advanced_topic', 'external_resource', 'module_video'])
    .describe('The category of suggestion: review basic concepts, focus on practicing specific areas, explore an advanced topic, seek external resources (like articles), or watch a specific module video.'),
  suggestedTopic: z.string().describe('A concise description of the suggested topic or area to focus on (e.g., "Key concepts of HTML structure", "Advanced CSS Flexbox techniques").'),
  reasoning: z.string().describe('A brief explanation for why this suggestion is being made based on the quiz score and module content.'),
  suggestedAction: z.string().describe('A concrete action the learner can take (e.g., "Re-read the section on HTML tags in the module.", "Watch the module video: https://youtube.com/embed/example", "Search for video lectures on advanced JavaScript asynchronous patterns.").'),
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

Based on their score and the module's content, provide a helpful and actionable supplementary content suggestion.

- If the score is low (e.g., below 50%), suggest reviewing fundamental concepts from the module. Set "suggestionType" to 'review_basics'. The suggestedAction should encourage re-reading parts of the module or seeking foundational explanations for key terms mentioned in the summary.
- If the score is moderate (e.g., 50% to 75%), suggest focusing on specific areas they might have struggled with or practicing more. Set "suggestionType" to 'focused_practice'. The suggestedAction could involve specific exercises related to concepts in the summary or looking up examples.
- If the score is high (e.g., above 75%):
    - **If "moduleVideoUrls" are listed under 'Available module videos for consideration' and are not empty:**
        - Your primary task is to select THE MOST RELEVANT video from that list to recommend, considering the module's content summary.
        - Set "suggestionType" to 'module_video'.
        - The "suggestedTopic" MUST relate to the content of the video you selected from the list (e.g., "Explore [Video Topic] in more detail").
        - The "reasoning" should explain that because the learner performed well, this specific video can help them deepen their understanding or see practical applications.
        - The "suggestedAction" MUST be in the exact format: "Watch the module video: [URL of the video you selected from the list]".
    - **Otherwise (if no "moduleVideoUrls" are available, or none from the list seem relevant for advanced exploration based on the module content summary):**
        - Set "suggestionType" to 'advanced_topic' or 'external_resource'.
        - The "suggestedTopic" should be an advanced topic related to the module content summary (e.g., "Advanced Applications of {{moduleTitle}}").
        - The "reasoning" should encourage exploring advanced concepts due to the high score.
        - The "suggestedAction" should be a specific search query or type of resource, like "Search for articles on 'Advanced applications of {{moduleTitle}}'" or "Find video lectures on 'Advanced [Specific Concept from Module Content Summary]'".

Provide a clear "suggestedTopic", "reasoning" for your suggestion, and a "suggestedAction" the learner can take. Be encouraging and constructive.
Keep your suggestions concise and directly related to the module content summary and score.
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
    const {output} = await prompt(input);
    return output!;
  }
);

