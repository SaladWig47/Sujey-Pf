// A portfolio analysis AI agent.
//
// - analyzePortfolio - A function that handles the portfolio analysis process.
// - AnalyzePortfolioInput - The input type for the analyzePortfolio function.
// - AnalyzePortfolioOutput - The return type for the analyzePortfolio function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePortfolioInputSchema = z.object({
  portfolioDescription: z
    .string()
    .describe('A comprehensive description of the portfolio, including projects, skills, and experience.'),
});
export type AnalyzePortfolioInput = z.infer<typeof AnalyzePortfolioInputSchema>;

const AnalyzePortfolioOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggestions to improve the portfolio appeal and effectiveness.'),
  overallScore: z.number().describe('An overall score of the portfolio on a scale of 1 to 100.'),
});
export type AnalyzePortfolioOutput = z.infer<typeof AnalyzePortfolioOutputSchema>;

export async function analyzePortfolio(input: AnalyzePortfolioInput): Promise<AnalyzePortfolioOutput> {
  return analyzePortfolioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePortfolioPrompt',
  input: {schema: AnalyzePortfolioInputSchema},
  output: {schema: AnalyzePortfolioOutputSchema},
  prompt: `You are an expert portfolio analyst. Your task is to evaluate the provided portfolio description and provide actionable suggestions to improve its appeal and effectiveness.

Portfolio Description: {{{portfolioDescription}}}

Consider the following aspects when analyzing the portfolio:
- Visual appeal and design
- Clarity and conciseness of descriptions
- Relevance of projects and skills to the target audience
- Overall presentation and organization

Provide a list of suggestions and an overall score (1-100) for the portfolio.
Suggestions should be actionable items to increase the score of the portfolio.

Output the suggestions in JSON format.`, 
});

const analyzePortfolioFlow = ai.defineFlow(
  {
    name: 'analyzePortfolioFlow',
    inputSchema: AnalyzePortfolioInputSchema,
    outputSchema: AnalyzePortfolioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
