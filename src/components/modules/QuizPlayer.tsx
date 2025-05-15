
"use client";

import type { AiQuizQuestion } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, AlertTriangle, RotateCcw, Lightbulb, ChevronRight, ChevronLeft } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser';
// import { Badge } from '../ui/badge'; // Not used

interface QuizPlayerProps {
  moduleId: string;
  questions: AiQuizQuestion[];
  onQuizComplete: (score: number, correctAnswers: number, totalQuestions: number) => void;
}

export default function QuizPlayer({ moduleId, questions, onQuizComplete }: QuizPlayerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [answerStatuses, setAnswerStatuses] = useState<Array<'correct' | 'incorrect' | 'unanswered'>>(
    () => Array(questions.length).fill('unanswered')
  );

  const { completeModule } = useCurrentUser();

  useEffect(() => {
    // Reset state if questions change (e.g., new quiz generated)
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setIsQuizFinished(false);
    setAnswerStatuses(Array(questions.length).fill('unanswered'));
  }, [questions]);

  if (!questions || questions.length === 0) {
    return (
      <Card className="border-dashed border-muted-foreground/50">
        <CardContent className="p-6 text-center">
          <AlertTriangle className="mx-auto h-10 w-10 text-yellow-500 mb-3" />
          <p className="text-muted-foreground">No quiz questions currently available.</p>
          <p className="text-xs text-muted-foreground">Try generating a new quiz.</p>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswerIndex;
    const newAnswerStatuses = [...answerStatuses];
    newAnswerStatuses[currentQuestionIndex] = isCorrect ? 'correct' : 'incorrect';
    setAnswerStatuses(newAnswerStatuses);

    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setIsQuizFinished(true);
      const finalScore = (score / questions.length) * 100;
      onQuizComplete(finalScore, score, questions.length);
      completeModule(moduleId, finalScore); 
    }
  };
  
  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setIsQuizFinished(false);
    setAnswerStatuses(Array(questions.length).fill('unanswered'));
     // Potentially call onQuizComplete with reset values if parent needs to know about retake start
  };


  if (isQuizFinished) {
    const finalScorePercentage = (score / questions.length) * 100;
    return (
      <Card className="shadow-lg border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Quiz Completed!</CardTitle>
          <CardDescription>Here's how you performed:</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className={`text-6xl font-bold ${finalScorePercentage >= 70 ? 'text-accent' : 'text-destructive'}`}>
            {finalScorePercentage.toFixed(0)}%
          </div>
          <p className="text-lg text-muted-foreground">
            You answered {score} out of {questions.length} questions correctly.
          </p>
          {finalScorePercentage >= 70 ? (
            <div className="flex items-center justify-center text-accent p-3 bg-accent/10 rounded-md">
              <CheckCircle2 className="h-6 w-6 mr-2" />
              <span className="font-semibold">Excellent work! You passed.</span>
            </div>
          ) : (
            <div className="flex items-center justify-center text-destructive p-3 bg-destructive/10 rounded-md">
              <XCircle className="h-6 w-6 mr-2" />
              <span className="font-semibold">Keep practicing! You can retake the quiz.</span>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center pt-4">
          <Button onClick={handleRetakeQuiz} variant="outline" className="text-primary border-primary hover:bg-primary/10">
            <RotateCcw className="mr-2 h-4 w-4" /> Retake Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="shadow-md border-muted/50">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Question {currentQuestionIndex + 1} <span className="text-sm text-muted-foreground">of {questions.length}</span></CardTitle>
           {/* Progress Dots Indicator */}
          <div className="flex space-x-1">
            {questions.map((_, index) => (
              <span
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index < currentQuestionIndex
                    ? answerStatuses[index] === 'correct' ? 'bg-accent' : 'bg-destructive'
                    : index === currentQuestionIndex ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
        <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="mt-2 h-1.5" />
      </CardHeader>
      <CardContent className="space-y-5 py-5">
        <p className="text-md font-semibold min-h-[3em]">{currentQuestion.question}</p>
        <RadioGroup
          value={selectedAnswer !== null ? selectedAnswer.toString() : undefined}
          onValueChange={(value) => setSelectedAnswer(parseInt(value))}
          disabled={showFeedback}
          className="space-y-2"
        >
          {currentQuestion.options.map((option, index) => {
            let feedbackClass = '';
            let IconComponent = null;
            if (showFeedback) {
              if (index === currentQuestion.correctAnswerIndex) {
                feedbackClass = 'border-accent text-accent bg-accent/10 ring-1 ring-accent';
                IconComponent = <CheckCircle2 className="h-5 w-5 text-accent" />;
              } else if (index === selectedAnswer) {
                feedbackClass = 'border-destructive text-destructive bg-destructive/10 ring-1 ring-destructive';
                IconComponent = <XCircle className="h-5 w-5 text-destructive" />;
              } else {
                 feedbackClass = 'opacity-60';
              }
            }
            return (
              <Label
                key={index}
                htmlFor={`option-${index}`}
                className={`flex items-center justify-between space-x-3 p-3 border rounded-lg cursor-pointer transition-all duration-200 ease-in-out ${feedbackClass} ${!showFeedback ? 'hover:bg-muted/50 hover:border-primary/50' : ''}`}
              >
                <div className="flex items-center space-x-3">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} disabled={showFeedback} className="border-primary/50 data-[state=checked]:border-primary" />
                    <span>{option}</span>
                </div>
                {IconComponent}
              </Label>
            );
          })}
        </RadioGroup>
        {showFeedback && currentQuestion.explanation && (
          <Card className="bg-primary/5 border-primary/20 shadow-sm">
            <CardHeader className="pb-2 pt-3">
                <CardTitle className="text-sm flex items-center gap-2 font-medium text-primary"><Lightbulb className="w-4 h-4"/> Explanation</CardTitle>
            </CardHeader>
            <CardContent className="text-sm pb-3 text-foreground/80">
                {currentQuestion.explanation}
            </CardContent>
          </Card>
        )}
      </CardContent>
      <CardFooter className="flex justify-end pt-4">
        {showFeedback ? (
          <Button onClick={handleNextQuestion} className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]">
            {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleAnswerSubmit} disabled={selectedAnswer === null} className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]">
            Submit Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
