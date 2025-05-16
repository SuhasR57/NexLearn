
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
});
export type SuggestSupplementaryContentInput = z.infer<typeof SuggestSupplementaryContentInputSchema>;

const SuggestSupplementaryContentOutputSchema = z.object({
  suggestionType: z.enum(['review_basics', 'focused_practice', 'advanced_topic', 'external_resource'])
    .describe('The category of suggestion: review basic concepts, focus on practicing specific areas, explore an advanced topic, or seek external resources (like video lectures or articles).'),
  suggestedTopic: z.string().describe('A concise description of the suggested topic or area to focus on (e.g., "Key concepts of HTML structure", "Advanced CSS Flexbox techniques").'),
  reasoning: z.string().describe('A brief explanation for why this suggestion is being made based on the quiz score and module content.'),
  suggestedAction: z.string().describe('A concrete action the learner can take (e.g., "Re-read the section on HTML tags in the module.", "Search for video lectures on advanced JavaScript asynchronous patterns.", "Practice more exercises on verb conjugations.").'),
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

Based on their score and the module's content, provide a helpful and actionable supplementary content suggestion.

- If the score is low (e.g., below 50%), suggest reviewing fundamental concepts from the module. Set suggestionType to 'review_basics'. The suggestedAction should encourage re-reading parts of the module or seeking foundational explanations for key terms mentioned in the summary.
- If the score is moderate (e.g., 50% to 75%), suggest focusing on specific areas they might have struggled with or practicing more. Set suggestionType to 'focused_practice'. The suggestedAction could involve specific exercises related to concepts in the summary or looking up examples.
- If the score is high (e.g., above 75%), suggest exploring a more advanced topic related to the module, or an external resource for deeper learning. Set suggestionType to 'advanced_topic' or 'external_resource'. **Prioritize suggesting relevant video lectures as an engaging way to deepen understanding or explore related concepts. For example, if the module is about 'JavaScript Essentials', a good video suggestion might be 'Advanced JavaScript asynchronous patterns'.** The suggestedAction should be very specific, such as "Search on YouTube for 'Advanced [Identified Topic from Module Content Summary] tutorial'" or "Find a detailed video explanation of [Specific Concept from Module Content Summary]". If suggesting an article or other resource, also be specific.

Provide a clear 'suggestedTopic', 'reasoning' for your suggestion, and a 'suggestedAction' the learner can take. Be encouraging and constructive.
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
    // The input.moduleContentSummary is already summarized by the caller (QuizPlayer.tsx)
    // No need for additional summarization here.
    const {output} = await prompt(input);
    return output!;
  }
);

