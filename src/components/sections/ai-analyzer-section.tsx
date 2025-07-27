"use client";

import { useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { analyzePortfolio, type AnalyzePortfolioOutput } from '@/ai/flows/portfolio-analyzer';
import { Lightbulb, CheckCircle, Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';


export function AiAnalyzerSection() {
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<AnalyzePortfolioOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 50) {
      toast({
        title: "Description too short",
        description: "Please provide a more detailed description of your portfolio (at least 50 characters).",
        variant: "destructive",
      });
      return;
    }

    startTransition(async () => {
      try {
        const res = await analyzePortfolio({ portfolioDescription: description });
        setResult(res);
      } catch (error) {
        console.error(error);
        toast({
          title: "Analysis Failed",
          description: "Something went wrong while analyzing your portfolio. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <section id="ai-analyzer" className="container py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <Lightbulb className="mx-auto mb-4 h-12 w-12 text-accent" />
        <h2 className="font-headline text-3xl font-bold md:text-4xl">AI Portfolio Analyzer</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Get instant feedback on your portfolio. Paste a description of your work and let our AI provide suggestions to improve its appeal and effectiveness.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Portfolio Description</CardTitle>
            <CardDescription>
              Be as descriptive as possible for the best results. Include projects, skills, and experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                placeholder="e.g., A portfolio showcasing full-stack projects using React, Node.js, and TypeScript. Includes an e-commerce site with Stripe integration and a real-time chat application..."
                className="min-h-[200px]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isPending}
              />
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Analyze Portfolio
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              Suggestions and score will appear here after analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-grow flex-col items-center justify-center">
            {isPending ? (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p>Analyzing your portfolio...</p>
              </div>
            ) : result ? (
              <div className="w-full space-y-6">
                <div>
                  <div className="mb-2 flex justify-between font-medium">
                    <span>Overall Score</span>
                    <span>{result.overallScore}/100</span>
                  </div>
                  <Progress value={result.overallScore} className="h-4" />
                </div>
                <div>
                  <h4 className="mb-3 font-semibold">Suggestions for Improvement:</h4>
                  <ul className="space-y-3">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                        <span className="text-sm text-muted-foreground">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <p>Your results are waiting.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
