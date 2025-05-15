
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Construction } from 'lucide-react';
import Image from 'next/image';

export default function DiscussionForumPlaceholder() {
  return (
    <Card className="mt-8 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <MessageSquare className="h-6 w-6 text-primary" />
          Discussion Forum
        </CardTitle>
        <CardDescription>Connect with peers and instructors.</CardDescription>
      </CardHeader>
      <CardContent className="text-center py-10">
        <Construction className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-muted-foreground">Feature Coming Soon!</h3>
        <p className="text-sm text-muted-foreground mt-2">
          Interactive discussion forums are under development. Stay tuned!
        </p>
         <div className="mt-6 opacity-50">
            <Image 
                src="https://placehold.co/300x150.png" 
                width={300} 
                height={150} 
                alt="Discussion placeholder graphic" 
                className="mx-auto rounded-md"
                data-ai-hint="forum community"
            />
        </div>
      </CardContent>
    </Card>
  );
}
