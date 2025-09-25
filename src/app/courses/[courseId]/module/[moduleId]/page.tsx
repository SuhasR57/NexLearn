
"use client"; 

import { useParams, useRouter } from 'next/navigation';
import { getModuleById } from '@/lib/data';
import QuizGeneratorClient from '@/components/modules/QuizGeneratorClient';
import DiscussionForumPlaceholder from '@/components/modules/DiscussionForumPlaceholder';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ChevronLeft, AlertCircle, Video, FileText, Puzzle, Volume2, VolumeX } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState, useRef } from 'react';
import type { Module } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';


export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = typeof params.courseId === 'string' ? params.courseId : '';
  const moduleId = typeof params.moduleId === 'string' ? params.moduleId : '';

  const [module, setModule] = useState<Module | undefined | null>(undefined); // undefined: loading, null: not found
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSpeechApiSupported, setIsSpeechApiSupported] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (courseId && moduleId) {
      const fetchedModule = getModuleById(courseId, moduleId);
      setModule(fetchedModule || null);
      // Reset speech state when module changes
      if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    }
  }, [courseId, moduleId]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSpeechApiSupported(true);
    } else {
      setIsSpeechApiSupported(false);
    }

    // Cleanup speech when component unmounts
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false); 
    };
  }, []);


  const handleToggleSpeech = () => {
    if (!isSpeechApiSupported) {
      toast({
        title: "Feature Not Supported",
        description: "Your browser does not support text-to-speech.",
        variant: "destructive",
      });
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      if (contentRef.current && contentRef.current.textContent && contentRef.current.textContent.trim()) {
        const textToSpeak = contentRef.current.textContent;
        
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.onstart = () => {
          setIsSpeaking(true);
        };
        utterance.onend = () => {
          setIsSpeaking(false);
        };
        utterance.onerror = (event) => {
          console.error('SpeechSynthesisUtterance.onerror', event);
          toast({
            title: "Speech Error",
            description: "Could not read the text aloud. Please try again.",
            variant: "destructive",
          });
          setIsSpeaking(false);
        };
        window.speechSynthesis.speak(utterance);
      } else {
         toast({
            title: "No Content",
            description: "There is no text content available to read aloud for this module.",
            variant: "destructive",
          });
      }
    }
  };

  if (module === undefined) { 
    return (
      <div className="container mx-auto py-8 space-y-6">
        <Skeleton className="h-8 w-3/4 mb-4" /> 
        <Skeleton className="h-10 w-1/2 mb-6" /> 
        <Skeleton className="h-10 w-full rounded-md mb-4" /> 
        <Skeleton className="h-96 w-full rounded-lg" /> 
        <Skeleton className="h-48 w-full rounded-lg mt-8" /> 
      </div>
    );
  }
  
  if (module === null) {
    return (
      <div className="container mx-auto py-8 text-center">
        <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Module Not Found</AlertTitle>
          <AlertDescription>
            The module you are looking for does not exist.
            <Button variant="link" asChild onClick={() => router.back()} className="block mt-2">
                Go Back
            </Button>
             <Link href={`/courses/${courseId}`} className="block mt-2 underline">Return to Course</Link>
          </AlertDescription>
        </Alert>
      </div>
    );
  }
  
  const defaultTab = (module.videoUrls && module.videoUrls.length > 0) ? "video" : "text";

  return (
    <div className="container mx-auto py-8 space-y-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/">Dashboard</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/courses">Courses</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href={`/courses/${courseId}`}>{courseId}</Link></BreadcrumbLink> 
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{module.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{module.title}</h1>
        <Button variant="outline" onClick={() => router.back()} className="shrink-0">
          <ChevronLeft className="mr-2 h-4 w-4" /> Back to Course
        </Button>
      </div>
      <p className="text-muted-foreground">{module.description}</p>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 mb-6 sticky top-16 bg-background/95 backdrop-blur-sm z-30 shadow-sm">
          <TabsTrigger value="video" disabled={!module.videoUrls || module.videoUrls.length === 0}>
            <Video className="mr-2 h-4 w-4" /> Video Lesson
          </TabsTrigger>
          <TabsTrigger value="text">
            <FileText className="mr-2 h-4 w-4" /> Reading Material
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <Puzzle className="mr-2 h-4 w-4" /> Practice Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="video">
          <Card className="shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <CardHeader>
              <CardTitle className="text-xl">Video Content</CardTitle>
            </CardHeader>
            <CardContent>
              {module.videoUrls && module.videoUrls.length > 0 && module.videoUrls[0] ? (
                <div className="aspect-video rounded-lg overflow-hidden shadow-md border border-border">
                  <iframe
                    className="w-full h-full"
                    src={module.videoUrls[0]}
                    title={`${module.title} Video Content`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  <Video className="mx-auto h-12 w-12 mb-4" />
                  <p>No video content available for this module.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="text">
          <Card className="shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <CardTitle className="text-xl">Reading Material</CardTitle>
                <Button 
                  onClick={handleToggleSpeech} 
                  disabled={!isSpeechApiSupported || !module.content?.trim()} 
                  variant="outline" 
                  size="sm"
                  aria-label={isSpeaking ? "Stop reading aloud" : "Read aloud"}
                >
                  {isSpeaking ? <VolumeX className="mr-2 h-4 w-4" /> : <Volume2 className="mr-2 h-4 w-4" />}
                  {isSpeaking ? 'Stop Reading' : 'Read Aloud'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div ref={contentRef} className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl max-w-none dark:prose-invert whitespace-pre-line">
                {module.content}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <QuizGeneratorClient module={module} />
          </div>
        </TabsContent>
      </Tabs>

      <DiscussionForumPlaceholder />
    </div>
  );
}
