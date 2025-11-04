'use server';

/**
 * @fileOverview AI Certification Coach for personalized learning path recommendations.
 *
 * This file defines a Genkit flow that analyzes a learner's performance, goals, and skills
 * to suggest a personalized learning path.
 *
 * @exports {AICertificationCoachPersonalizedRecommendationsInput} - Input type for the flow.
 * @exports {AICertificationCoachPersonalizedRecommendationsOutput} - Output type for the flow.
 * @exports {getPersonalizedRecommendations} - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema
const AICertificationCoachPersonalizedRecommendationsInputSchema = z.object({
  performanceMetrics: z.string().describe('Learner performance metrics (e.g., average grade, assignment time).'),
  certificationGoals: z.string().describe('Learner certification goals.'),
  skillSet: z.string().describe('Learner skill set.'),
  previousActivity: z.string().describe('Learner previous activity (e.g. courses taken, lessons completed)')
});

export type AICertificationCoachPersonalizedRecommendationsInput = z.infer<
  typeof AICertificationCoachPersonalizedRecommendationsInputSchema
>;

// Output schema
const AICertificationCoachPersonalizedRecommendationsOutputSchema = z.object({
  learningPath: z.string().describe('Personalized learning path recommendations.'),
});

export type AICertificationCoachPersonalizedRecommendationsOutput = z.infer<
  typeof AICertificationCoachPersonalizedRecommendationsOutputSchema
>;

// Flow definition
const aiCertificationCoachPersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiCertificationCoachPersonalizedRecommendationsFlow',
    inputSchema: AICertificationCoachPersonalizedRecommendationsInputSchema,
    outputSchema: AICertificationCoachPersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await aiCertificationCoachPersonalizedRecommendationsPrompt(input);
    return output!;
  }
);

// Prompt definition
const aiCertificationCoachPersonalizedRecommendationsPrompt = ai.definePrompt({
  name: 'aiCertificationCoachPersonalizedRecommendationsPrompt',
  input: {schema: AICertificationCoachPersonalizedRecommendationsInputSchema},
  output: {schema: AICertificationCoachPersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI Certification Coach. Analyze the learner's performance, goals, skills and previous activity to suggest a personalized learning path.

Learner Performance Metrics: {{{performanceMetrics}}}
Learner Certification Goals: {{{certificationGoals}}}
Learner Skill Set: {{{skillSet}}}
Learner Previous Activity: {{{previousActivity}}}

Based on this information, provide a personalized learning path. Make sure to list specific courses and topics that the learner should focus on, and why.
`,
});

/**
 * Gets personalized learning path recommendations based on learner data.
 * @param input - The input data containing performance, goals, and skills.
 * @returns A promise that resolves to the learning path recommendations.
 */
export async function getPersonalizedRecommendations(
  input: AICertificationCoachPersonalizedRecommendationsInput
): Promise<AICertificationCoachPersonalizedRecommendationsOutput> {
  return aiCertificationCoachPersonalizedRecommendationsFlow(input);
}
