'use server';

/**
 * @fileOverview Recommends the next module for a learner based on their past performance.
 *
 * - recommendNextModule - A function that recommends the next module.
 * - RecommendNextModuleInput - The input type for the recommendNextModule function.
 * - RecommendNextModuleOutput - The return type for the recommendNextModule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendNextModuleInputSchema = z.object({
  learnerId: z.string().describe('The ID of the learner.'),
  completedModuleIds: z.array(z.string()).describe('The IDs of the modules the learner has completed.'),
  performanceData: z.record(z.number()).describe('A map of module IDs to performance scores (0-100).'),
  availableModuleIds: z.array(z.string()).describe('The IDs of the modules available to the learner.'),
});
export type RecommendNextModuleInput = z.infer<typeof RecommendNextModuleInputSchema>;

const RecommendNextModuleOutputSchema = z.object({
  moduleId: z.string().describe('The ID of the recommended next module.'),
  reason: z.string().describe('The reason for recommending this module.'),
});
export type RecommendNextModuleOutput = z.infer<typeof RecommendNextModuleOutputSchema>;

export async function recommendNextModule(input: RecommendNextModuleInput): Promise<RecommendNextModuleOutput> {
  return recommendNextModuleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendNextModulePrompt',
  input: {schema: RecommendNextModuleInputSchema},
  output: {schema: RecommendNextModuleOutputSchema},
  prompt: `You are an AI assistant that recommends the next module for a learner to work on.

  Consider the learner's past performance in previous modules and recommend a module that will help them improve their understanding of the subject.

  Learner ID: {{{learnerId}}}
  Completed Module IDs: {{#each completedModuleIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Performance Data: {{#each performanceData}}{{{@key}}}: {{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Available Module IDs: {{#each availableModuleIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Recommend the next module for the learner to work on, and explain your reasoning.  Be concise.
  `,
});

const recommendNextModuleFlow = ai.defineFlow(
  {
    name: 'recommendNextModuleFlow',
    inputSchema: RecommendNextModuleInputSchema,
    outputSchema: RecommendNextModuleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
