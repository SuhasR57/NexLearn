
"use client";

import type { AiQuizQuestion } from '@/lib/types'; 
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, AlertTriangle, RotateCcw, Lightbulb, ChevronRight, Loader2, Sparkles, Film, HelpCircle, Play } from 'lucide-react'; 
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { suggestSupplementaryContent, type SuggestSupplementaryContentInput, type SuggestSupplementaryContentOutput } from '@/ai/flows/suggest-supplementary-content';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'; 
import Link from 'next/link';

interface QuizPlayerProps {
  moduleId: string;
  moduleTitle: string;
  moduleContent: string; 
  moduleVideoUrls?: string[];
  questions: AiQuizQuestion[];
  onQuizComplete: (score: number, correctAnswers: number, totalQuestions: number) => void;
  onRetake: () => void; 
}

interface IncorrectAnswerDetail {
  questionText: string;
  userAnswer: string;
  correctAnswer: string;
  explanationForCorrect?: string;
}

export default function QuizPlayer({ moduleId, moduleTitle, moduleContent, moduleVideoUrls, questions, onQuizComplete, onRetake }: QuizPlayerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [answerStatuses, setAnswerStatuses] = useState<Array<'correct' | 'incorrect' | 'unanswered'>>(
    () => Array(questions.length).fill('unanswered')
  );
  const [incorrectAnswers, setIncorrectAnswers] = useState<IncorrectAnswerDetail[]>([]);
  
  const [supplementaryContent, setSupplementaryContent] = useState<SuggestSupplementaryContentOutput | null>(null);
  const [isSupplementaryLoading, setIsSupplementaryLoading] = useState(false);
  const [supplementaryError, setSupplementaryError] = useState<string | null>(null);

  const [conditionallySuggestedVideoUrl, setConditionallySuggestedVideoUrl] = useState<string | null>(null);
  const [videoToEmbed, setVideoToEmbed] = useState<string | null>(null);


  const { completeModule } = useCurrentUser();
  const { toast } = useToast();

  useEffect(() => {
    // Reset state when questions prop changes (e.g., new quiz generated)
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setIsQuizFinished(false);
    setAnswerStatuses(Array(questions.length).fill('unanswered'));
    setIncorrectAnswers([]);
    setSupplementaryContent(null);
    setIsSupplementaryLoading(false);
    setSupplementaryError(null);
    setConditionallySuggestedVideoUrl(null);
    setVideoToEmbed(null);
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
    } else {
      setIncorrectAnswers(prev => [
        ...prev,
        {
          questionText: currentQuestion.question,
          userAnswer: currentQuestion.options[selectedAnswer as number], 
          correctAnswer: currentQuestion.options[currentQuestion.correctAnswerIndex],
          explanationForCorrect: currentQuestion.explanation
        }
      ]);
    }
    setShowFeedback(true);
  };

  const fetchSupplementaryContent = async (finalScore: number) => {
    setIsSupplementaryLoading(true);
    setSupplementaryError(null);
    try {
      const input: SuggestSupplementaryContentInput = {
        moduleTitle: moduleTitle,
        moduleContentSummary: moduleContent.substring(0, 2000) + (moduleContent.length > 2000 ? '...' : ''),
        quizScore: finalScore,
        moduleVideoUrls: moduleVideoUrls || [],
        incorrectlyAnsweredQuestions: incorrectAnswers,
      };
      const suggestion = await suggestSupplementaryContent(input);
      setSupplementaryContent(suggestion);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not fetch supplementary suggestions.";
      setSupplementaryError(message);
      toast({
        title: "Suggestion Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSupplementaryLoading(false);
    }
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setIsQuizFinished(true);
      const finalScorePercentage = (score / questions.length) * 100;
      onQuizComplete(finalScorePercentage, score, questions.length);
      completeModule(moduleId, finalScorePercentage); 
      toast({
        title: "Quiz Finished!",
        description: `You scored ${finalScorePercentage.toFixed(0)}% (${score}/${questions.length}) on the "${moduleTitle}" quiz.`,
        variant: finalScorePercentage >= 70 ? "default" : "default"
      });
      fetchSupplementaryContent(finalScorePercentage);

      // New video suggestion logic
      let videoUrlToSuggest: string | null = null;
      if (moduleVideoUrls && moduleVideoUrls.length > 0) {
        if (finalScorePercentage > 70) {
          videoUrlToSuggest = moduleVideoUrls[0];
        } else if (moduleVideoUrls.length > 1) {
          videoUrlToSuggest = moduleVideoUrls[1];
        } else { // Only 1 video available
          videoUrlToSuggest = moduleVideoUrls[0];
        }
      }
      setConditionallySuggestedVideoUrl(videoUrlToSuggest);
    }
  };
  
  const handleRetakeQuiz = () => {
    setVideoToEmbed(null); // Ensure embedded video is cleared on retake
    setConditionallySuggestedVideoUrl(null);
    onRetake(); 
  };

  const renderSuggestedAction = (action: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    if (action.startsWith("Watch the module video: ") || action.startsWith("Search on YouTube for") || urlRegex.test(action)) {
        const match = action.match(urlRegex);
        if (match && match[0]) {
            const url = match[0];
            const preText = action.substring(0, action.indexOf(url));
            const postText = action.substring(action.indexOf(url) + url.length);
             return (
                <>
                    {preText}
                    <Link href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">
                        {url}
                    </Link>
                    {postText}
                </>
            );
        }
    }
    return action;
  };


  if (isQuizFinished) {
    const finalScorePercentage = (score / questions.length) * 100;
    return (
      <div className="space-y-6">
        <Card className="shadow-lg border-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Quiz Completed!</CardTitle>
            <CardDescription>Here's how you performed on "{moduleTitle}":</CardDescription>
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

        {/* Suggested Video Section */}
        {conditionallySuggestedVideoUrl && !videoToEmbed && (
          <Card className="shadow-md bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Film className="h-5 w-5 text-primary" /> Suggested Video</CardTitle>
              <CardDescription>Based on your score, we recommend watching this video.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button onClick={() => setVideoToEmbed(conditionallySuggestedVideoUrl)}>
                <Play className="mr-2 h-4 w-4" /> Watch Suggested Video
              </Button>
            </CardContent>
          </Card>
        )}

        {videoToEmbed && (
          <Card className="shadow-md bg-primary/5 border-primary/20">
             <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Film className="h-5 w-5 text-primary" /> Playing Suggested Video</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-lg overflow-hidden shadow-md border border-border">
                <iframe
                    className="w-full h-full"
                    src={videoToEmbed}
                    title="Suggested Module Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                ></iframe>
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Supplementary Content Section */}
        {isSupplementaryLoading && (
          <Card className="shadow-md border-muted/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary animate-pulse" /> AI Feedback</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
              <p className="text-muted-foreground">Generating personalized feedback...</p>
            </CardContent>
          </Card>
        )}

        {supplementaryError && !isSupplementaryLoading && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Suggestion Error</AlertTitle>
            <AlertDescription>{supplementaryError}</AlertDescription>
          </Alert>
        )}
        
        {supplementaryContent && !isSupplementaryLoading && !supplementaryError && (
          <>
            {supplementaryContent.mistakeAnalysis && (
              <Card className="shadow-md bg-orange-500/5 border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><HelpCircle className="h-5 w-5 text-orange-600" /> Mistake Analysis & Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-foreground/90">{supplementaryContent.mistakeAnalysis}</p>
                </CardContent>
              </Card>
            )}

            <Card className="shadow-md bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" /> AI Learning Tip: Next Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-primary">{supplementaryContent.suggestedTopic}</p>
                <p className="text-sm text-muted-foreground"><span className="font-medium">Why?</span> {supplementaryContent.reasoning}</p>
                <p className="text-sm"><span className="font-medium">Try this:</span> {renderSuggestedAction(supplementaryContent.suggestedAction)}</p>
              </CardContent>
              <CardFooter>
                  <p className="text-xs text-muted-foreground italic">Suggestion based on your score of {finalScorePercentage.toFixed(0)}% for "{moduleTitle}".</p>
              </CardFooter>
            </Card>
          </>
        )}
      </div>
    );
  }

  return (
    <Card className="shadow-md border-muted/50">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Question {currentQuestionIndex + 1} <span className="text-sm text-muted-foreground">of {questions.length}</span></CardTitle>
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
