
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Download, BookText } from 'lucide-react';

interface NotebookDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NotebookDialog({ isOpen, onOpenChange }: NotebookDialogProps) {
  const [notes, setNotes] = useState<string>('');

  const handleDownloadNotes = () => {
    if (!notes.trim()) {
      // Silently return if notes are empty, or add a toast notification if desired
      return;
    }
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

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] h-[70vh] flex flex-col shadow-xl">
        <DialogHeader className="p-6">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <BookText className="h-6 w-6 text-primary" />
            My Notebook
          </DialogTitle>
          <DialogDescription>
            Jot down your thoughts, summaries, or anything important. Your notes can be downloaded.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-grow px-6 pb-2 pt-0"> {/* Adjusted padding for textarea container */}
          <Textarea
            placeholder="Start typing your notes here..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="h-full w-full resize-none text-sm rounded-md border-input focus-visible:ring-primary"
            aria-label="Notebook text area"
          />
        </div>
        <DialogFooter className="p-6 border-t border-border gap-2 sm:justify-between">
           <DialogClose asChild>
            <Button type="button" variant="outline">
              Close
            </Button>
          </DialogClose>
          <Button onClick={handleDownloadNotes} disabled={!notes.trim()} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Download className="mr-2 h-4 w-4" />
            Download Notes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
