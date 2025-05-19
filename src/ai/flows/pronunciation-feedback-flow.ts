
'use server';
/**
 * @fileOverview An AI agent for providing text-based pronunciation feedback.
 *
 * - getPronunciationFeedback - A function that gives tips for pronouncing a given phrase.
 * - PronunciationFeedbackInput - The input type for the function.
 * - PronunciationFeedbackOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PronunciationFeedbackInputSchema = z.object({
  phrase: z.string().describe('The English word or phrase the user wants to practice pronouncing.'),
});
export type PronunciationFeedbackInput = z.infer<typeof PronunciationFeedbackInputSchema>;

const PronunciationFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Constructive tips and guidance on how to pronounce the given phrase. This may include simplified phonetic emphasis or common pitfalls for learners.'),
});
export type PronunciationFeedbackOutput = z.infer<typeof PronunciationFeedbackOutputSchema>;

export async function getPronunciationFeedback(input: PronunciationFeedbackInput): Promise<PronunciationFeedbackOutput> {
  return pronunciationFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pronunciationFeedbackPrompt',
  input: {schema: PronunciationFeedbackInputSchema},
  output: {schema: PronunciationFeedbackOutputSchema},
  prompt: `You are a helpful language assistant for the NexLearn platform.
A student wants to practice pronouncing the following English word or phrase: "{{{phrase}}}"

Provide clear, concise, and actionable pronunciation tips for this specific phrase. Consider common difficulties learners might have. You can include:
- Emphasis on specific syllables.
- Simplified phonetic guidance (e.g., "The 'th' sound is like in 'think'").
- Mentioning silent letters, if any.
- Common mistakes to avoid for this phrase.
- Keep the feedback focused and encouraging.
- Do not ask the user to record audio. Your feedback is based purely on the provided text.
- Format the feedback for easy readability, perhaps using bullet points if giving multiple tips.
Output only the feedback text.`,
});

const pronunciationFeedbackFlow = ai.defineFlow(
  {
    name: 'pronunciationFeedbackFlow',
    inputSchema: PronunciationFeedbackInputSchema,
    outputSchema: PronunciationFeedbackOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output || !output.feedback) {
        return { feedback: "I'm sorry, I couldn't generate pronunciation tips at this moment. Please try again." };
    }
    return output;
  }
);
