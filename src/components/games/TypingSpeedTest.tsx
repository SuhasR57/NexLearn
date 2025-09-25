
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { RefreshCw, Type, CheckCircle, XCircle, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion'; // Ensured motion is imported

const sampleTexts = [
  "The quick brown fox jumps over the lazy dog.",
  "Programming is the art of telling another human being what one wants the computer to do.",
  "Firebase Studio helps you build amazing applications with ease and speed.",
  "Learning new things is always an adventure, full of challenges and rewards.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts."
];

const getRandomText = () => sampleTexts[Math.floor(Math.random() * sampleTexts.length)];

export default function TypingSpeedTest() {
  const [textToType, setTextToType] = useState<string | null>(null); // Initialize with null
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);
  const [results, setResults] = useState<{wpm: number, accuracy: number} | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Set initial random text on client mount to avoid hydration mismatch
  useEffect(() => {
    if (!textToType && !gameActive && !results) { // Only set initial text if not already set or game running/finished
        setTextToType(getRandomText());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Runs once on client mount

  const resetGame = useCallback(() => {
    setTextToType(getRandomText()); // Get a new random text on reset
    setUserInput('');
    setStartTime(null);
    setGameActive(false);
    setWpm(0);
    setAccuracy(0);
    setTimeLeft(60);
    setResults(null);
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
    if (inputRef.current) {
        inputRef.current.focus();
    }
  }, [intervalId]);

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);
      setIntervalId(timer);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameActive) {
      endGame();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameActive, timeLeft]);


  const startGame = () => {
    resetGame(); // resetGame now sets a new random text
    setGameActive(true);
    setStartTime(Date.now());
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const endGame = () => {
    if (!startTime || !gameActive) return;
    setGameActive(false);
    if (intervalId) clearInterval(intervalId);

    const endTime = Date.now();
    const durationInMinutes = (endTime - startTime) / (1000 * 60);
    const typedWords = userInput.trim().split(/\s+/).filter(word => word.length > 0).length; // Ensure empty strings are not counted
    const calculatedWpm = durationInMinutes > 0 ? Math.round(typedWords / durationInMinutes) : 0;
    
    let correctChars = 0;
    if (textToType) { // Check if textToType is not null
        const shorterLength = Math.min(textToType.length, userInput.length);
        for (let i = 0; i < shorterLength; i++) {
          if (textToType[i] === userInput[i]) {
            correctChars++;
          }
        }
        const calculatedAccuracy = textToType.length > 0 ? Math.round((correctChars / textToType.length) * 100) : 0;
        setWpm(calculatedWpm);
        setAccuracy(calculatedAccuracy);
        setResults({ wpm: calculatedWpm, accuracy: calculatedAccuracy });
    } else { // Should not happen if game logic is correct, but as a fallback
        setWpm(0);
        setAccuracy(0);
        setResults({ wpm: 0, accuracy: 0 });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!gameActive || !textToType) return;
    
    const newTypedValue = e.target.value;
    setUserInput(newTypedValue);

    if (newTypedValue === textToType) {
      endGame();
    }
  };

  const getHighlightedText = () => {
    if (!textToType) {
      return <span className="text-muted-foreground">Preparing text...</span>;
    }
    return textToType.split('').map((char, index) => {
      let charClass = "text-muted-foreground";
      if (index < userInput.length) {
        charClass = char === userInput[index] ? "text-green-500" : "text-red-500 bg-red-500/20";
      }
      if (gameActive && index === userInput.length) {
        charClass += " animate-pulse border-b-2 border-primary";
      }
      return <span key={index} className={charClass}>{char}</span>;
    });
  };


  return (
    <Card className="shadow-lg w-full">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-xl flex items-center gap-2">
                <Type className="h-6 w-6 text-primary" />
                Typing Speed Challenge
            </CardTitle>
            {gameActive && (
                 <div className="flex items-center gap-2 text-sm font-medium text-primary p-2 bg-primary/10 rounded-md">
                    <Timer className="h-5 w-5" />
                    <span>Time Left: {timeLeft}s</span>
                </div>
            )}
        </div>
        <CardDescription>Test your typing speed and accuracy. Type the text below as quickly and accurately as possible.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div 
            className={cn(
                "p-4 border rounded-md text-lg select-none min-h-[4em] sm:min-h-[6em] leading-relaxed tracking-wide",
                (!gameActive && !results) || !textToType ? "bg-secondary/50 filter blur-sm" : "bg-background"
            )}
            aria-hidden={(!gameActive && !results) || !textToType}
        >
          {results && textToType ?  // Ensure textToType is available for results display
            <span className="text-muted-foreground">Text was: "{textToType}"</span> 
            : getHighlightedText()
          }
        </div>

        <Input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={handleInputChange}
          placeholder={!textToType ? "Loading..." : (gameActive ? "Start typing here..." : "Click Start Game to begin")}
          disabled={!gameActive || results !== null || !textToType}
          className="text-lg p-3"
        />

        {!gameActive && !results && (
             <Button onClick={startGame} className="w-full" size="lg" disabled={!textToType}>
                {!textToType ? "Loading Game..." : "Start Game"}
            </Button>
        )}
        {(gameActive || results) && (
            <Button onClick={resetGame} variant="outline" className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" /> Reset
            </Button>
        )}

        {results && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-6 p-6 bg-muted/50 rounded-lg shadow-inner"
          >
            <h3 className="text-xl font-semibold text-center mb-4">Your Results!</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">{results.wpm}</p>
                <p className="text-sm text-muted-foreground">Words Per Minute</p>
              </div>
              <div>
                <p className={`text-3xl font-bold ${results.accuracy >= 90 ? 'text-accent' : 'text-orange-500'}`}>{results.accuracy}%</p>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </div>
            </div>
            {results.wpm > 0 && results.accuracy >= 90 && (
                 <p className="mt-4 text-center text-accent font-medium flex items-center justify-center gap-2">
                    <CheckCircle className="h-5 w-5"/> Great job!
                </p>
            )}
             {results.wpm > 0 && results.accuracy < 90 && (
                 <p className="mt-4 text-center text-orange-600 font-medium flex items-center justify-center gap-2">
                    <XCircle className="h-5 w-5"/> Keep practicing to improve accuracy!
                </p>
            )}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
