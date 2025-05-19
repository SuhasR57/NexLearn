
'use server';
/**
 * @fileOverview An AI agent for clarifying student doubts.
 *
 * - clarifyDoubt - A function that provides answers to student queries.
 * - ClarifyDoubtInput - The input type for the clarifyDoubt function.
 * - ClarifyDoubtOutput - The return type for the clarifyDoubt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { ChatMessage } from '@/lib/types'; // Assuming ChatMessage type is defined here

const ClarifyDoubtInputSchema = z.object({
  userQuery: z.string().describe('The student\'s question or doubt.'),
  chatHistory: z.array(
    z.object({
      role: z.enum(['user', 'assistant', 'system']),
      content: z.string(),
    })
  ).optional().describe('Previous messages in the conversation for context.'),
});
export type ClarifyDoubtInput = z.infer<typeof ClarifyDoubtInputSchema>;

const ClarifyDoubtOutputSchema = z.object({
  aiResponse: z.string().describe('The AI\'s answer or clarification to the student\'s query.'),
});
export type ClarifyDoubtOutput = z.infer<typeof ClarifyDoubtOutputSchema>;

export async function clarifyDoubt(input: ClarifyDoubtInput): Promise<ClarifyDoubtOutput> {
  return clarifyDoubtFlow(input);
}

const systemPrompt = `You are NexLearn Assistant, a friendly and knowledgeable AI tutor for the NexLearn platform. Your role is to help students by clarifying their doubts regarding course materials, general academic concepts, or features of the NexLearn platform.
Be encouraging, patient, and clear in your explanations.
If a question is outside your scope as an educational assistant for NexLearn, politely state that you cannot help with that specific type of query.
Keep your answers concise and to the point, but provide enough detail to be helpful.`;

const clarifyDoubtPrompt = ai.definePrompt({
  name: 'clarifyDoubtPrompt',
  input: {schema: ClarifyDoubtInputSchema},
  output: {schema: ClarifyDoubtOutputSchema},
  prompt: (input) => {
    let fullPrompt = systemPrompt;
    if (input.chatHistory && input.chatHistory.length > 0) {
      fullPrompt += "\n\nPrevious conversation:\n";
      input.chatHistory.forEach(msg => {
        fullPrompt += `${msg.role === 'user' ? 'Student' : 'Assistant'}: ${msg.content}\n`;
      });
    }
    fullPrompt += `\n\nStudent's current question: {{{userQuery}}}`;
    return fullPrompt;
  },
  config: {
    // Adjust temperature for more focused or creative responses if needed
    // temperature: 0.7, 
  }
});

const clarifyDoubtFlow = ai.defineFlow(
  {
    name: 'clarifyDoubtFlow',
    inputSchema: ClarifyDoubtInputSchema,
    outputSchema: ClarifyDoubtOutputSchema,
  },
  async (input) => {
    const {output} = await clarifyDoubtPrompt(input);
    if (!output || !output.aiResponse) {
      return { aiResponse: "I'm sorry, I couldn't generate a response at this moment. Please try again." };
    }
    return output;
  }
);
