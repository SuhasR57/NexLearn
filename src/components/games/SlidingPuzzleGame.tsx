
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CheckCircle2, RefreshCw, Shuffle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GRID_SIZE = 3;
const EMPTY_TILE = GRID_SIZE * GRID_SIZE; // Represent empty tile with the largest number

const generateSolvedTiles = () => {
  return Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => i + 1);
};

// Function to check if a puzzle state is solvable (for a 3x3 grid)
// Based on number of inversions. If grid width is odd, inversions must be even.
const isSolvable = (tiles: number[]): boolean => {
  let inversions = 0;
  const flatTiles = tiles.filter(t => t !== EMPTY_TILE); // Exclude empty tile for inversion count
  for (let i = 0; i < flatTiles.length; i++) {
    for (let j = i + 1; j < flatTiles.length; j++) {
      if (flatTiles[i] > flatTiles[j]) {
        inversions++;
      }
    }
  }
  return inversions % 2 === 0; // For 3x3 grid (odd width)
};

const shuffleTiles = (tiles: number[]): number[] => {
  let shuffledTiles;
  let attempts = 0;
  const maxAttempts = 100; // Prevent infinite loop

  do {
    shuffledTiles = [...tiles].sort(() => Math.random() - 0.5);
    attempts++;
  } while (!isSolvable(shuffledTiles) && attempts < maxAttempts);
  
  if (attempts >= maxAttempts && !isSolvable(shuffledTiles)) {
    // Fallback to a simple shuffle if a solvable one isn't found quickly (less ideal but prevents freezing)
    // Or, for a more robust solution, implement a shuffle by performing random moves from solved state.
    // For now, we'll accept that this might rarely produce an unsolvable puzzle if maxAttempts is hit.
    // A better shuffle would be to make N random valid moves from the solved state.
    // console.warn("Could not guarantee a solvable puzzle after max attempts. Using potentially unsolvable shuffle.");
    // A simple shuffle by random moves is more robust:
    let tempTiles = generateSolvedTiles();
    let emptyIndex = tempTiles.indexOf(EMPTY_TILE);
    for(let i = 0; i < 200; i++) { // Make 200 random moves
        const [emptyRow, emptyCol] = [Math.floor(emptyIndex / GRID_SIZE), emptyIndex % GRID_SIZE];
        const possibleMoves = [];
        if (emptyRow > 0) possibleMoves.push(emptyIndex - GRID_SIZE); // Move tile above empty down
        if (emptyRow < GRID_SIZE - 1) possibleMoves.push(emptyIndex + GRID_SIZE); // Move tile below empty up
        if (emptyCol > 0) possibleMoves.push(emptyIndex - 1); // Move tile left of empty right
        if (emptyCol < GRID_SIZE - 1) possibleMoves.push(emptyIndex + 1); // Move tile right of empty left
        
        const randomMoveIndex = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
        [tempTiles[emptyIndex], tempTiles[randomMoveIndex]] = [tempTiles[randomMoveIndex], tempTiles[emptyIndex]];
        emptyIndex = randomMoveIndex;
    }
    return tempTiles;
  }

  return shuffledTiles;
};


export default function SlidingPuzzleGame() {
  const [tiles, setTiles] = useState<number[]>(shuffleTiles(generateSolvedTiles()));
  const [isSolved, setIsSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  const checkWinCondition = useCallback((currentTiles: number[]) => {
    const solvedState = generateSolvedTiles();
    for (let i = 0; i < solvedState.length; i++) {
      if (currentTiles[i] !== solvedState[i]) {
        return false;
      }
    }
    return true;
  }, []);

  useEffect(() => {
    if (checkWinCondition(tiles)) {
      setIsSolved(true);
    }
  }, [tiles, checkWinCondition]);

  const resetGame = useCallback(() => {
    setTiles(shuffleTiles(generateSolvedTiles()));
    setIsSolved(false);
    setMoves(0);
  }, []);
  
  const handleTileClick = (index: number) => {
    if (isSolved || tiles[index] === EMPTY_TILE) return;

    const emptyTileIndex = tiles.indexOf(EMPTY_TILE);
    const tileRow = Math.floor(index / GRID_SIZE);
    const tileCol = index % GRID_SIZE;
    const emptyRow = Math.floor(emptyTileIndex / GRID_SIZE);
    const emptyCol = emptyTileIndex % GRID_SIZE;

    const isAdjacent = (Math.abs(tileRow - emptyRow) === 1 && tileCol === emptyCol) ||
                       (Math.abs(tileCol - emptyCol) === 1 && tileRow === emptyRow);

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyTileIndex]] = [newTiles[emptyTileIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(prev => prev + 1);
    }
  };

  const tileVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-2 sm:p-4 rounded-lg">
      <div className="flex justify-between w-full max-w-xs sm:max-w-sm text-sm mb-2">
        <p className="font-medium">Moves: <span className="text-primary font-bold">{moves}</span></p>
      </div>

      {isSolved ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-6 bg-accent/10 rounded-lg shadow-md w-full max-w-xs sm:max-w-sm"
        >
          <CheckCircle2 className="h-12 w-12 sm:h-16 sm:w-16 text-accent mx-auto mb-3" />
          <h2 className="text-xl sm:text-2xl font-bold text-accent mb-2">Congratulations!</h2>
          <p className="text-muted-foreground mb-4 text-sm sm:text-base">You solved the puzzle in {moves} moves.</p>
          <Button onClick={resetGame} size="lg">
            <RefreshCw className="mr-2 h-4 w-4" /> Play Again
          </Button>
        </motion.div>
      ) : (
        <div 
            className="grid gap-1 sm:gap-2 bg-muted/50 p-1 sm:p-2 rounded-md shadow-inner"
            style={{ 
                gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                width: 'clamp(240px, 100%, 360px)', // Responsive width
                aspectRatio: '1 / 1'
            }}
        >
          <AnimatePresence>
            {tiles.map((tile, index) => (
              <motion.div
                key={tile} // Use tile value as key for reordering animation if tiles are unique
                layout // Animate layout changes
                variants={tileVariants}
                initial="initial"
                animate="animate"
                transition={{ type: 'spring', stiffness: 300, damping: 20, duration: 0.3 }}
              >
                <Card
                  onClick={() => handleTileClick(index)}
                  className={cn(
                    "aspect-square flex items-center justify-center text-xl sm:text-2xl font-bold select-none transition-all duration-150",
                    tile === EMPTY_TILE ? "bg-secondary/30 opacity-50 cursor-default" : "bg-card hover:bg-secondary/70 shadow-md border cursor-pointer active:scale-95",
                    isSolved && tile !== EMPTY_TILE ? "border-accent" : "border-border"
                  )}
                >
                  <CardContent className="p-0 flex items-center justify-center w-full h-full">
                    {tile !== EMPTY_TILE && tile}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
      
      {!isSolved && (
        <Button onClick={resetGame} variant="outline" className="mt-4">
          <RefreshCw className="mr-2 h-4 w-4" /> Reset Game
        </Button>
      )}
    </div>
  );
}
