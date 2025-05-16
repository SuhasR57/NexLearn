
"use client";

import { useState } from 'react';
import { generateQuizQuestions, type GenerateQuizQuestionsInput, type GenerateQuizQuestionsOutput } from '@/ai/flows/generate-quiz-questions';
import type { AiQuizQuestion, Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, AlertTriangle, Loader2, Wand2 } from 'lucide-react';
import QuizPlayer from './QuizPlayer';
import { useToast } from '@/hooks/use-toast';

interface QuizGeneratorClientProps {
  module: Module;
}

const DEFAULT_NUMBER_OF_QUESTIONS = 10;

export default function QuizGeneratorClient({ module }: QuizGeneratorClientProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<AiQuizQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<{ score: number; correct: number; total: number } | null>(null);

  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setError(null);
    setQuizQuestions(null);
    setQuizResult(null); // Reset previous results when generating a new quiz

    try {
      const input: GenerateQuizQuestionsInput = {
        courseContent: module.content, // Use full content for quiz generation
        numberOfQuestions: DEFAULT_NUMBER_OF_QUESTIONS,
      };
      const output: GenerateQuizQuestionsOutput = await generateQuizQuestions(input);
      
      if (output.questions && output.questions.length > 0) {
        const questionsWithFallbackExplanation = output.questions.map(q => ({
            ...q,
            explanation: q.explanation || `The correct answer is option ${q.correctAnswerIndex + 1}. Review the module content for more details.`
        }));
        setQuizQuestions(questionsWithFallbackExplanation);
        toast({
          title: "Quiz Generated!",
          description: `Your ${questionsWithFallbackExplanation.length}-question quiz for "${module.title}" is ready.`,
          variant: "default"
        });
      } else {
        setError("The AI couldn't generate questions for this content. Please ensure the module content is substantial enough or try adjusting the number of questions.");
         toast({
          title: "Quiz Generation Failed",
          description: "No questions were generated. The module content might be too short or the AI service might be temporarily unavailable.",
          variant: "destructive"
        });
      }
    } catch (err) {
      console.error("Quiz generation failed:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during quiz generation. Please try again later.";
      setError(errorMessage);
      toast({
          title: "Quiz Generation Error",
          description: errorMessage,
          variant: "destructive"
        });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuizComplete = (score: number, correctAnswers: number, totalQuestions: number) => {
    setQuizResult({ score, correct: correctAnswers, total: totalQuestions });
    // Toast is now handled inside QuizPlayer along with supplementary content
  };

  return (
    <Card className="shadow-xl w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Quiz Generator
        </CardTitle>
        <CardDescription>Test your understanding of "{module.title}" with an AI-generated {DEFAULT_NUMBER_OF_QUESTIONS}-question quiz. Questions will cover a range of difficulty based on the module's content.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!quizQuestions && ( // Only show generate button if no quiz is active
          <Button onClick={handleGenerateQuiz} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Quiz...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate {DEFAULT_NUMBER_OF_QUESTIONS}-Question Quiz
              </>
            )}
          </Button>
        )}

        {error && (
          <div className="mt-4 p-4 bg-destructive/10 border border-destructive/30 text-destructive rounded-md text-sm flex items-start gap-2">
            <AlertTriangle className="h-5 w-5 mt-0.5 flex-shrink-0" />
            <div>
                <p className="font-semibold">Error Generating Quiz</p>
                <p>{error}</p>
            </div>
          </div>
        )}
      </CardContent>

      {quizQuestions && !error && (
        <div className="p-4 border-t">
          <h3 className="text-lg font-semibold mb-4 text-center">Your Quiz for "{module.title}"</h3>
          <QuizPlayer 
            moduleId={module.id} 
            moduleTitle={module.title}
            moduleContent={module.content} // Pass module content for supplementary suggestions
            questions={quizQuestions} 
            onQuizComplete={handleQuizComplete} 
            onRetake={() => { // Allow QuizPlayer to signal a retake
              setQuizQuestions(null);
              setQuizResult(null);
              setError(null);
            }}
          />
        </div>
      )}
      
      {quizResult && !quizQuestions && ( // Show last result only if quizQuestions is null (meaning quiz finished or retaken)
        <CardFooter className="mt-4 p-4 border-t bg-muted/50 rounded-b-lg">
           <div className="text-center w-full">
             <p className="font-semibold">Last Quiz Result for "{module.title}":</p>
             <p className={`text-lg font-bold ${quizResult.score >= 70 ? 'text-accent' : 'text-destructive'}`}>
                Score: {quizResult.score.toFixed(0)}% 
             </p>
             <p className="text-sm text-muted-foreground">({quizResult.correct} out of {quizResult.total} correct)</p>
           </div>
        </CardFooter>
      )}
    </Card>
  );
}
