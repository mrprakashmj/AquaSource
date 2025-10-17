'use server';

/**
 * @fileOverview Implements the Water Finder Quiz flow.
 *
 * This file exports:
 * - `waterFinderQuiz` - A function that takes user preferences and returns a mineral water recommendation.
 * - `WaterFinderQuizInput` - The input type for the waterFinderQuiz function.
 * - `WaterFinderQuizOutput` - The return type for the waterFinderQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WaterFinderQuizInputSchema = z.object({
  lifestyle: z
    .string()
    .describe(
      'The users lifestyle, e.g., active, sedentary, professional athlete.'
    ),
  healthGoals: z
    .string()
    .describe(
      'The users health goals, e.g., improve hydration, increase mineral intake, support bone health.'
    ),
  tastePreferences: z
    .string()
    .describe(
      'The users taste preferences, e.g., prefer a neutral taste, like a hint of citrus, enjoy a salty taste.'
    ),
});
export type WaterFinderQuizInput = z.infer<typeof WaterFinderQuizInputSchema>;

const WaterFinderQuizOutputSchema = z.object({
  recommendedWater: z
    .string()
    .describe(
      'The name of the recommended mineral water based on the quiz answers.'
    ),
  reasoning: z
    .string()
    .describe(
      'The explanation for why this mineral water was recommended based on the quiz answers.'
    ),
});
export type WaterFinderQuizOutput = z.infer<typeof WaterFinderQuizOutputSchema>;

export async function waterFinderQuiz(input: WaterFinderQuizInput): Promise<WaterFinderQuizOutput> {
  return waterFinderQuizFlow(input);
}

const waterFinderQuizPrompt = ai.definePrompt({
  name: 'waterFinderQuizPrompt',
  input: {schema: WaterFinderQuizInputSchema},
  output: {schema: WaterFinderQuizOutputSchema},
  prompt: `You are an expert mineral water sommelier. A user has answered a quiz to help determine
the best mineral water for them. Based on their answers, recommend one of our mineral waters and explain why it is a good fit.

Here are the users answers:

Lifestyle: {{{lifestyle}}}
Health Goals: {{{healthGoals}}}
Taste Preferences: {{{tastePreferences}}}

Respond with the recommended water and the reasoning. The response must be in JSON format:
{
  "recommendedWater": "[Water Name]",
  "reasoning": "[Why this water is recommended]"
}
`,
});

const waterFinderQuizFlow = ai.defineFlow(
  {
    name: 'waterFinderQuizFlow',
    inputSchema: WaterFinderQuizInputSchema,
    outputSchema: WaterFinderQuizOutputSchema,
  },
  async input => {
    const {output} = await waterFinderQuizPrompt(input);
    return output!;
  }
);
