
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { X, Bot, Send, Sparkles, MessageSquare, Loader2, Mic, Volume2, Info } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ChatMessage } from '@/lib/types';
import { clarifyDoubt } from '@/ai/flows/clarify-doubt-flow';
import { getPronunciationFeedback } from '@/ai/flows/pronunciation-feedback-flow';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ChatbotDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ChatbotDialog({ isOpen, onOpenChange }: ChatbotDialogProps) {
  const [notes, setNotes] = useState<string>('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartOffset, setDragStartOffset] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentChatMessage, setCurrentChatMessage] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Pronunciation state
  const [pronunciationPhrase, setPronunciationPhrase] = useState('');
  const [pronunciationFeedback, setPronunciationFeedback] = useState<string | null>(null);
  const [isPronunciationLoading, setIsPronunciationLoading] = useState(false);

  useEffect(() => {
    // Initialize position on mount (client-side only)
    if (typeof window !== 'undefined' && cardRef.current) {
        const initialX = window.innerWidth - (cardRef.current.offsetWidth || 400) - 20; // 400px width + 20px from right edge
        const initialY = window.innerHeight - (cardRef.current.offsetHeight || 550) - 20; // 550px height + 20px from bottom edge
        setPosition({ x: initialX > 20 ? initialX : 20, y: initialY > 20 ? initialY : 20 });
    }

    // Initial greeting message for chat
    if (chatMessages.length === 0) {
      setChatMessages([{ id: 'greeting', role: 'assistant', content: "Hello! I'm NexLearn Assistant. How can I help you today?" }]);
    }
  }, [isOpen, chatMessages.length]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current && (e.target as HTMLElement).closest('.drag-handle')) {
      setIsDragging(true);
      const cardRect = cardRef.current.getBoundingClientRect();
      setDragStartOffset({
        x: e.clientX - cardRect.left,
        y: e.clientY - cardRect.top,
      });
      e.preventDefault();
    }
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging && cardRef.current) {
      let newX = e.clientX - dragStartOffset.x;
      let newY = e.clientY - dragStartOffset.y;
      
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
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);


  const handleSendChatMessage = async () => {
    if (!currentChatMessage.trim() || isChatLoading) return;

    const newUserMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content: currentChatMessage.trim() };
    setChatMessages(prev => [...prev, newUserMessage]);
    setCurrentChatMessage('');
    setIsChatLoading(true);

    try {
      const historyToConsider = chatMessages.slice(-5); // Send last 5 messages for context
      const result = await clarifyDoubt({ userQuery: newUserMessage.content, chatHistory: historyToConsider });
      const aiResponse: ChatMessage = { id: Date.now().toString() + '-ai', role: 'assistant', content: result.aiResponse };
      setChatMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error clarifying doubt:", error);
      const errorResponse: ChatMessage = { id: Date.now().toString() + '-err', role: 'system', content: "Sorry, I encountered an error. Please try again." };
      setChatMessages(prev => [...prev, errorResponse]);
       toast({ title: "Chatbot Error", description: "Could not get a response.", variant: "destructive" });
    } finally {
      setIsChatLoading(false);
    }
  };
  
  const handleGetPronunciationFeedback = async () => {
    if (!pronunciationPhrase.trim() || isPronunciationLoading) return;
    
    setIsPronunciationLoading(true);
    setPronunciationFeedback(null);
    try {
      const result = await getPronunciationFeedback({ phrase: pronunciationPhrase.trim() });
      setPronunciationFeedback(result.feedback);
    } catch (error) {
      console.error("Error getting pronunciation feedback:", error);
      setPronunciationFeedback("Sorry, I encountered an error while fetching pronunciation tips. Please try again.");
      toast({ title: "Pronunciation Error", description: "Could not get feedback.", variant: "destructive" });
    } finally {
      setIsPronunciationLoading(false);
    }
  };


  if (!isOpen) {
    return null;
  }

  return (
    <Card
      ref={cardRef}
      className="fixed w-[90vw] max-w-sm h-[550px] shadow-xl flex flex-col bg-card border border-border z-50"
      style={{
        top: `${position.y}px`,
        left: `${position.x}px`,
        userSelect: isDragging ? 'none' : 'auto',
      }}
    >
      <CardHeader
        className="p-3 flex flex-row items-center justify-between space-y-0 cursor-move drag-handle"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg">NexLearn Assistant</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} className="text-muted-foreground hover:text-foreground h-7 w-7">
          <X className="h-4 w-4" />
          <span className="sr-only">Close Assistant</span>
        </Button>
      </CardHeader>
      
      <Tabs defaultValue="chat" className="flex-grow flex flex-col overflow-hidden">
        <TabsList className="grid w-full grid-cols-2 shrink-0 mx-3 mt-1 mb-2">
          <TabsTrigger value="chat"><MessageSquare className="mr-2 h-4 w-4"/>Chat</TabsTrigger>
          <TabsTrigger value="pronunciation"><Volume2 className="mr-2 h-4 w-4"/>Pronunciation</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="flex-grow flex flex-col p-3 pt-0 overflow-hidden">
          <ScrollArea className="flex-grow pr-3 mb-2 -mr-3 h-[330px]">
            <div className="space-y-3">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "p-2.5 rounded-lg max-w-[85%] text-sm whitespace-pre-wrap",
                    msg.role === 'user' ? "bg-primary text-primary-foreground self-end ml-auto" : 
                    msg.role === 'assistant' ? "bg-muted text-foreground self-start mr-auto" :
                    "bg-yellow-100 text-yellow-800 text-xs text-center self-center w-full italic" 
                  )}
                >
                  {msg.content}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          <div className="mt-auto flex items-center gap-2 pt-2 border-t">
            <Textarea
              placeholder="Ask a question..."
              value={currentChatMessage}
              onChange={(e) => setCurrentChatMessage(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendChatMessage();}}}
              rows={1}
              className="flex-grow resize-none min-h-[40px] max-h-[100px] text-sm"
              disabled={isChatLoading}
            />
            <Button onClick={handleSendChatMessage} disabled={isChatLoading || !currentChatMessage.trim()} size="icon" className="h-10 w-10">
              {isChatLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="pronunciation" className="flex-grow flex flex-col p-3 pt-0 space-y-3 overflow-hidden">
          <CardDescription className="text-xs text-center">Type a word or phrase and get tips on how to pronounce it.</CardDescription>
          <Input 
            placeholder="Enter word/phrase to practice"
            value={pronunciationPhrase}
            onChange={(e) => setPronunciationPhrase(e.target.value)}
            disabled={isPronunciationLoading}
            className="text-sm"
          />
          <Button onClick={handleGetPronunciationFeedback} disabled={isPronunciationLoading || !pronunciationPhrase.trim()} className="w-full">
            {isPronunciationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Get Pronunciation Tips
          </Button>
          {pronunciationFeedback && (
            <ScrollArea className="flex-grow border rounded-md p-3 bg-muted/50 h-[250px]">
              <h4 className="font-semibold text-sm mb-1.5 text-primary">Pronunciation Feedback:</h4>
              <div className="text-sm whitespace-pre-wrap text-foreground/90">
                {pronunciationFeedback}
              </div>
            </ScrollArea>
          )}
          {!pronunciationFeedback && !isPronunciationLoading && (
            <div className="flex-grow flex flex-col items-center justify-center text-muted-foreground text-center p-4 border border-dashed rounded-md bg-muted/30">
                <Info className="h-8 w-8 mb-2"/>
                <p className="text-sm">Enter a phrase above and click "Get Pronunciation Tips" to see AI-powered suggestions.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  );
}
