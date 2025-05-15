
"use client";

import { useState } from 'react';
import { generateQuizQuestions, type GenerateQuizQuestionsInput, type GenerateQuizQuestionsOutput } from '@/ai/flows/generate-quiz-questions';
import type { AiQuizQuestion, Module } from '@/lib/types';
import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea'; // Not used
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, AlertTriangle, Loader2, Wand2 } from 'lucide-react';
import QuizPlayer from './QuizPlayer';
import { useToast } from '@/hooks/use-toast';

interface QuizGeneratorClientProps {
  module: Module;
}

export default function QuizGeneratorClient({ module }: QuizGeneratorClientProps) {
  const [numberOfQuestions, setNumberOfQuestions] = useState(3); // Default to 3 questions
  const [isLoading, setIsLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<AiQuizQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<{ score: number; correct: number; total: number } | null>(null);

  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setError(null);
    setQuizQuestions(null);
    setQuizResult(null);

    try {
      const input: GenerateQuizQuestionsInput = {
        courseContent: module.content,
        numberOfQuestions: Number(numberOfQuestions),
      };
      const output: GenerateQuizQuestionsOutput = await generateQuizQuestions(input);
      
      if (output.questions && output.questions.length > 0) {
        const questionsWithFallbackExplanation = output.questions.map(q => ({
            ...q,
            // The AI flow might not consistently return explanations.
            // Providing a generic fallback if explanation is missing.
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
    toast({
      title: "Quiz Finished!",
      description: `You scored ${score.toFixed(0)}% (${correctAnswers}/${totalQuestions}) on the "${module.title}" quiz.`,
      variant: score >= 70 ? "default" : "default" 
    });
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Quiz Generator
        </CardTitle>
        <CardDescription>Test your understanding of "{module.title}" with an AI-generated quiz.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="numQuestions">Number of Questions (1-5):</Label>
          <input
            type="number"
            id="numQuestions"
            value={numberOfQuestions}
            onChange={(e) => {
                const val = parseInt(e.target.value);
                if (val >= 1 && val <= 5) setNumberOfQuestions(val);
            }}
            min="1"
            max="5"
            className="mt-1 block w-full p-2 border border-input rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm bg-background text-foreground"
            disabled={isLoading}
          />
        </div>
        <Button onClick={handleGenerateQuiz} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Quiz...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate Quiz
            </>
          )}
        </Button>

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
          <QuizPlayer moduleId={module.id} questions={quizQuestions} onQuizComplete={handleQuizComplete} />
        </div>
      )}
      
      {quizResult && (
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
