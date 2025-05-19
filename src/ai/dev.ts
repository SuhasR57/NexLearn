
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-quiz-questions.ts';
import '@/ai/flows/recommend-next-module.ts';
import '@/ai/flows/personalized-recommendations.ts';
import '@/ai/flows/quiz-generator.ts';
import '@/ai/flows/suggest-supplementary-content.ts';
import '@/ai/flows/clarify-doubt-flow.ts';
import '@/ai/flows/pronunciation-feedback-flow.ts';
