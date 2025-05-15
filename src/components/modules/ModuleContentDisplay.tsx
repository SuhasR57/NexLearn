
import type { Module } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ModuleContentDisplayProps {
  module: Module;
}

export default function ModuleContentDisplay({ module }: ModuleContentDisplayProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{module.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl max-w-none dark:prose-invert whitespace-pre-line">
          {module.content}
        </div>
      </CardContent>
    </Card>
  );
}
