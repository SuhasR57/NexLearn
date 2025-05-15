'use server';

/**
 * @fileOverview An AI agent that generates multiple-choice quiz questions based on the provided content.
 *
 * - quizGenerator - A function that generates quiz questions.
 * - QuizGeneratorInput - The input type for the quizGenerator function.
 * - QuizGeneratorOutput - The return type for the quizGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizGeneratorInputSchema = z.object({
  content: z.string().describe('The content to generate quiz questions from.'),
  numQuestions: z.number().describe('The number of quiz questions to generate.'),
});
export type QuizGeneratorInput = z.infer<typeof QuizGeneratorInputSchema>;

const QuizGeneratorOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      options: z.array(z.string()).describe('The multiple-choice options for the question.'),
      correctAnswerIndex: z.number().describe('The index of the correct answer in the options array.'),
    })
  ).describe('An array of multiple-choice quiz questions.'),
});
export type QuizGeneratorOutput = z.infer<typeof QuizGeneratorOutputSchema>;

export async function quizGenerator(input: QuizGeneratorInput): Promise<QuizGeneratorOutput> {
  return quizGeneratorFlow(input);
}

const quizGeneratorPrompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: {schema: QuizGeneratorInputSchema},
  output: {schema: QuizGeneratorOutputSchema},
  prompt: `You are a quiz generator that creates multiple-choice questions from the given content.\n\n  Given the following content, generate {{numQuestions}} multiple-choice questions with 4 options each.\n  Mark the correct answer with the correctAnswerIndex.\n\n  Content: {{{content}}}\n\n  Output the questions in JSON format. Do not provide any surrounding text, only the JSON.`,
});

const quizGeneratorFlow = ai.defineFlow(
  {
    name: 'quizGeneratorFlow',
    inputSchema: QuizGeneratorInputSchema,
    outputSchema: QuizGeneratorOutputSchema,
  },
  async input => {
    const {output} = await quizGeneratorPrompt(input);
    return output!;
  }
);
