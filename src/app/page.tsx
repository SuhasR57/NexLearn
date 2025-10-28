
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, GitFork, Sparkles, Lightbulb, Flame, PlayCircle, GraduationCap, Zap, Rocket, Target } from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: string;
}

const features: Feature[] = [
  {
    icon: GitFork,
    title: 'Adaptive Learning Paths',
    description: 'Unlock modules progressively as you master concepts, ensuring a solid foundation for advanced topics.',
    delay: '200ms',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Quizzes',
    description: 'Test your knowledge with dynamic quizzes tailored to module content and varying difficulty levels.',
    delay: '300ms',
  },
  {
    icon: Lightbulb,
    title: 'Personalized Recommendations',
    description: 'Receive AI-driven suggestions for your next module, based on your unique learning journey and performance.',
    delay: '400ms',
  },
  {
    icon: Flame,
    title: 'Study Streaks & Motivation',
    description: 'Build and maintain your study streak, track your daily goals, and stay motivated on your learning path.',
    delay: '500ms',
  },
  {
    icon: PlayCircle,
    title: 'Rich Module Content',
    description: 'Engage with diverse learning materials, including video lectures and comprehensive text-based content.',
    delay: '600ms',
  },
  {
    icon: GraduationCap,
    title: 'Smart Supplementary Content',
    description: 'Get AI suggestions for further study—from foundational reviews to advanced topics—based on your quiz results.',
    delay: '700ms',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-background text-center animate-in fade-in duration-1000 ease-out">
        <div className="absolute inset-0 opacity-50 overflow-hidden">
          {/* Optional subtle background pattern or image here */}
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <Zap className="mx-auto h-12 w-12 md:h-16 md:w-16 text-primary mb-4 md:mb-6 animate-in fade-in zoom-in-50 delay-200 duration-700" />
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-12 delay-300 duration-700">
            NextLearn: <span className="text-primary">Intelligent Learning</span>, Personalized For You.
          </h1>
          <p className="text-md md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-10 delay-400 duration-700">
            Elevate your skills with our adaptive MOOC platform. Experience progressive content unlocking, AI-generated quizzes, study streaks, and personalized recommendations designed to maximize your course completion and understanding.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-8 delay-500 duration-700">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transform hover:scale-105 transition-transform">
              <Link href="/courses">
                Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Placeholder for a visual element or subtle divider */}
       <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-border/50"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-background px-2 text-muted-foreground">
            <Rocket className="h-5 w-5 text-primary" />
          </span>
        </div>
      </div>


      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 animate-in fade-in slide-in-from-bottom-8 duration-500 ease-out">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Choose <span className="text-primary">NexLearn</span>?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Our platform is packed with features to help students learn effectively and stay engaged.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/50 animate-in fade-in slide-in-from-bottom-8 duration-500 ease-out"
                style={{ animationDelay: feature.delay || `${100 + index * 100}ms` }}
              >
                <CardHeader className="flex flex-row items-start gap-4 pb-4">
                   <div className="p-3 rounded-full bg-primary/10 text-primary">
                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                   </div>
                   <CardTitle className="text-xl font-semibold pt-2">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works / Simplicity Section */}
      <section className="py-16 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 animate-in fade-in slide-in-from-bottom-8 duration-500 ease-out">
            <Target className="mx-auto h-12 w-12 text-primary mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Simple Steps to Success</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Getting started with NexLearn is easy. Follow your personalized path to knowledge.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { title: '1. Explore & Enroll', description: 'Browse our diverse course catalog and enroll in what sparks your interest.', icon: PlayCircle, delay: '200ms' },
              { title: '2. Learn & Practice', description: 'Engage with interactive modules, video lectures, and AI-powered quizzes.', icon: Sparkles, delay: '300ms' },
              { title: '3. Achieve & Grow', description: 'Track your progress, build study streaks, and unlock your full potential.', icon: GraduationCap, delay: '400ms' },
            ].map((step) => (
              <div 
                key={step.title} 
                className="p-6 bg-background rounded-lg shadow-md animate-in fade-in slide-in-from-bottom-8 duration-500 ease-out"
                style={{ animationDelay: step.delay }}
              >
                <step.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 md:py-28 bg-gradient-to-tr from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 text-center animate-in fade-in zoom-in-90 duration-700 ease-out">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Ready to Start Your Learning Adventure?</h2>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-8">
            Join NextLearn today and transform the way you learn.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl transform hover:scale-105 transition-transform">
            <Link href="/courses">
              View All Courses <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
