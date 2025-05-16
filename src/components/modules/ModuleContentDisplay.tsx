
import type { Module } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ModuleContentDisplayProps {
  module: Module;
}

export default function ModuleContentDisplay({ module }: ModuleContentDisplayProps) {
  return (
    <Card className="shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <CardHeader>
        <CardTitle className="text-2xl">{module.title}</CardTitle>
      </CardHeader>
      <CardContent>
        {module.videoUrl && (
          <div className="aspect-video mb-6 rounded-lg overflow-hidden shadow-md border border-border">
            <iframe
              className="w-full h-full"
              src={module.videoUrl}
              title={`${module.title} Video Content`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        )}
        <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none dark:prose-invert whitespace-pre-line">
          {module.content}
        </div>
      </CardContent>
    </Card>
  );
}

