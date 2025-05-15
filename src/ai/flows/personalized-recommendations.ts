'use server';

/**
 * @fileOverview Recommends personalized learning content based on learner performance and engagement.
 *
 * - getPersonalizedRecommendations - A function that returns personalized content recommendations.
 * - GetPersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - GetPersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPersonalizedRecommendationsInputSchema = z.object({
  learnerId: z.string().describe('The ID of the learner.'),
  completedModuleIds: z.array(z.string()).describe('The IDs of the modules the learner has completed.'),
  performanceData: z.record(z.number()).describe('A map of module IDs to performance scores (0-100).'),
  availableModuleIds: z.array(z.string()).describe('The IDs of the modules available to the learner.'),
  engagementMetrics: z.record(z.number()).describe('A map of module IDs to engagement scores (e.g., time spent, forum participation).'),
});
export type GetPersonalizedRecommendationsInput = z.infer<typeof GetPersonalizedRecommendationsInputSchema>;

const GetPersonalizedRecommendationsOutputSchema = z.object({
  recommendedModuleIds: z.array(z.string()).describe('The IDs of the recommended modules, ordered by relevance.'),
  reasoning: z.string().describe('The AI reasoning behind the recommendations.'),
});
export type GetPersonalizedRecommendationsOutput = z.infer<typeof GetPersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: GetPersonalizedRecommendationsInput): Promise<GetPersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: GetPersonalizedRecommendationsInputSchema},
  output: {schema: GetPersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized learning content recommendations based on a learner's performance, completed modules, and engagement metrics.

  Learner ID: {{{learnerId}}}
  Completed Module IDs: {{#each completedModuleIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Performance Data: {{#each performanceData}}{{{@key}}}: {{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Available Module IDs: {{#each availableModuleIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Engagement Metrics: {{#each engagementMetrics}}{{{@key}}}: {{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Recommend the next modules for the learner to work on, ordered by relevance, and explain your reasoning. Be concise.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: GetPersonalizedRecommendationsInputSchema,
    outputSchema: GetPersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
