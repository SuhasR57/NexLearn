
import type { Metadata } from 'next';
import { Inter as FontSans } from 'next/font/google'; // Using Inter as a common, readable sans-serif font
import './globals.css';
import { cn } from '@/lib/utils';
import AppShell from '@/components/layout/AppShell';
import { Toaster } from "@/components/ui/toaster";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-geist-sans", // Keep original variable name if preferred, or change to --font-sans
});

export const metadata: Metadata = {
  title: 'LearnBoost | Adaptive MOOC Platform',
  description: 'LearnBoost - Maximize course completion with an engaging, adaptive learning environment. Featuring progressive content unlocking, AI quiz generation, study streaks, and personalized recommendations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        <AppShell>
          {children}
        </AppShell>
        <Toaster />
      </body>
    </html>
  );
}
