
'use server';

/**
 * @fileOverview An AI agent for generating multiple-choice quiz questions from course content.
 *
 * - generateQuizQuestions - A function that generates quiz questions.
 * - GenerateQuizQuestionsInput - The input type for the generateQuizQuestions function.
 * - GenerateQuizQuestionsOutput - The return type for the generateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizQuestionsInputSchema = z.object({
  courseContent: z.string().describe('The current course content to generate questions from.'),
  numberOfQuestions: z.number().describe('The number of multiple-choice questions to generate.'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const GenerateQuizQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      options: z.array(z.string()).describe('The multiple-choice options for the question.'),
      correctAnswerIndex: z.number().describe('The index of the correct answer in the options array.'),
      explanation: z.string().optional().describe('A brief explanation for why the correct answer is correct.')
    })
  ).describe('An array of multiple-choice quiz questions.'),
});
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: GenerateQuizQuestionsInput): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const generateQuizQuestionsPrompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `You are a quiz generator that creates multiple-choice questions from course content.

  Given the following course content, generate {{numberOfQuestions}} multiple-choice questions with 4 options each.
  The questions should cover a range of difficulty levels (e.g., easy, medium, hard) based on the complexity of the provided module content.
  For each question, provide the question text, 4 multiple-choice options, the index of the correct answer, and a brief explanation for the correct answer.
  Mark the correct answer with the correctAnswerIndex.

  Course Content: {{{courseContent}}}

  Output the questions in JSON format according to the provided schema.
  Do not provide any surrounding text, only the JSON.`,
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await generateQuizQuestionsPrompt(input);
    return output!;
  }
);
