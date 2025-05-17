
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  Anchor, Award, Bell, Bike, Book, Briefcase, Camera, Cat,
  Sun, Moon, Star, Cloud, Heart, Smile, Coffee, Pizza,
  AlertTriangle, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const icons = [
  Sun, Moon, Star, Cloud, Heart, Smile, Coffee, Pizza
];

interface CardItem {
  id: number;
  icon: React.ElementType;
  isFlipped: boolean;
  isMatched: boolean;
  uniqueId: string; 
}

const shuffleArray = (array: any[]) => {
  return array.sort(() => Math.random() - 0.5);
};

const generateCards = (): CardItem[] => {
  const pairedIcons = icons.flatMap((Icon, index) => [
    { id: index, icon: Icon, isFlipped: false, isMatched: false, uniqueId: `card-${index}-a` },
    { id: index, icon: Icon, isFlipped: false, isMatched: false, uniqueId: `card-${index}-b` },
  ]);
  return shuffleArray(pairedIcons);
};

export default function MemoryMatchGame() {
  const [cards, setCards] = useState<CardItem[]>(generateCards());
  const [flippedCardIndices, setFlippedCardIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const resetGame = useCallback(() => {
    setCards(generateCards());
    setFlippedCardIndices([]);
    setMatchedPairs(0);
    setMoves(0);
    setIsChecking(false);
    setGameWon(false);
  }, []);

  useEffect(() => {
    if (matchedPairs === icons.length) {
      setGameWon(true);
    }
  }, [matchedPairs]);

  useEffect(() => {
    if (flippedCardIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedCardIndices;
      setMoves(prev => prev + 1);

      if (cards[firstIndex].id === cards[secondIndex].id) {
        // Match
        setCards(prevCards =>
          prevCards.map((card, index) =>
            index === firstIndex || index === secondIndex
              ? { ...card, isMatched: true, isFlipped: true }
              : card
          )
        );
        setMatchedPairs(prev => prev + 1);
        setFlippedCardIndices([]);
        setIsChecking(false);
      } else {
        // No match
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map((card, index) =>
              index === firstIndex || index === secondIndex
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCardIndices([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [flippedCardIndices, cards]);

  const handleCardClick = (index: number) => {
    if (isChecking || cards[index].isFlipped || cards[index].isMatched || flippedCardIndices.length === 2) {
      return;
    }

    setCards(prevCards =>
      prevCards.map((card, i) =>
        i === index ? { ...card, isFlipped: true } : card
      )
    );
    setFlippedCardIndices(prev => [...prev, index]);
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-4 rounded-lg">
      <div className="flex justify-between w-full max-w-md text-sm mb-4">
        <p className="font-medium">Moves: <span className="text-primary font-bold">{moves}</span></p>
        <p className="font-medium">Matched Pairs: <span className="text-accent font-bold">{matchedPairs} / {icons.length}</span></p>
      </div>

      {gameWon ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-6 bg-accent/10 rounded-lg shadow-md"
        >
          <CheckCircle2 className="h-16 w-16 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-accent mb-2">Congratulations!</h2>
          <p className="text-muted-foreground mb-4">You found all pairs in {moves} moves.</p>
          <Button onClick={resetGame} size="lg">Play Again</Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md w-full">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.uniqueId}
                initial={false}
                animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ perspective: '1000px' }}
              >
                <Card
                  onClick={() => handleCardClick(index)}
                  className={cn(
                    "aspect-square flex items-center justify-center cursor-pointer transition-all duration-200 transform hover:scale-105",
                    "shadow-md border-2",
                    card.isFlipped || card.isMatched ? "bg-card border-primary/50" : "bg-secondary hover:bg-secondary/80 border-border",
                    card.isMatched ? "opacity-50 cursor-default border-accent" : "hover:border-primary"
                  )}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <CardContent className="p-0 flex items-center justify-center w-full h-full">
                    <div style={{ transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)', backfaceVisibility: 'hidden' }} className="absolute w-full h-full flex items-center justify-center">
                      {/* This is the back of the card, could be a logo or pattern */}
                    </div>
                    <div style={{ transform: card.isFlipped || card.isMatched ? 'rotateY(0deg)' : 'rotateY(-180deg)', backfaceVisibility: 'hidden' }} className="absolute w-full h-full flex items-center justify-center">
                       {(card.isFlipped || card.isMatched) && <IconComponent className="w-1/2 h-1/2 text-primary" />}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
      
      {!gameWon && (
        <Button onClick={resetGame} variant="outline" className="mt-6">
          Reset Game
        </Button>
      )}
    </div>
  );
}
