
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Download, X, BookText } from 'lucide-react';

interface NotebookDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NotebookDialog({ isOpen, onOpenChange }: NotebookDialogProps) {
  const [notes, setNotes] = useState<string>('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartOffset, setDragStartOffset] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize position on mount (client-side only)
     if (typeof window !== 'undefined' && cardRef.current) {
        const initialX = window.innerWidth - (cardRef.current.offsetWidth || 350) - 20; // 20px from right edge
        const initialY = 20; // 20px from top edge
        setPosition({ x: initialX > 0 ? initialX : 20, y: initialY });
    }
  }, [isOpen]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current && (e.target as HTMLElement).closest('.drag-handle')) {
      setIsDragging(true);
      const cardRect = cardRef.current.getBoundingClientRect();
      setDragStartOffset({
        x: e.clientX - cardRect.left,
        y: e.clientY - cardRect.top,
      });
      // Prevent text selection while dragging
      e.preventDefault();
    }
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && cardRef.current) {
      let newX = e.clientX - dragStartOffset.x;
      let newY = e.clientY - dragStartOffset.y;

      // Keep within viewport boundaries
      newX = Math.max(0, Math.min(newX, window.innerWidth - cardRef.current.offsetWidth));
      newY = Math.max(0, Math.min(newY, window.innerHeight - cardRef.current.offsetHeight));
      
      setPosition({ x: newX, y: newY });
    }
  }, [isDragging, dragStartOffset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleDownloadNotes = () => {
    if (!notes.trim()) return;
    const blob = new Blob([notes], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NexLearn_Notes.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Card
      ref={cardRef}
      className="fixed w-[90vw] max-w-sm h-[450px] shadow-xl flex flex-col bg-card border border-border"
      style={{
        top: `${position.y}px`,
        left: `${position.x}px`,
        zIndex: 50, // Ensure it's above most content
        userSelect: isDragging ? 'none' : 'auto',
      }}
    >
      <CardHeader
        className="p-4 flex flex-row items-center justify-between space-y-0 cursor-move drag-handle"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
            <BookText className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">My Notebook</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
          <span className="sr-only">Close Notebook</span>
        </Button>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <Textarea
          placeholder="Start typing your notes here..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="h-full w-full resize-none text-sm rounded-md border-input focus-visible:ring-primary flex-grow"
          aria-label="Notebook text area"
        />
      </CardContent>
      <CardFooter className="p-4 border-t border-border">
        <Button onClick={handleDownloadNotes} disabled={!notes.trim()} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download className="mr-2 h-4 w-4" />
          Download Notes
        </Button>
      </CardFooter>
    </Card>
  );
}
