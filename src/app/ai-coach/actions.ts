// This file is no longer needed for the new UI, but kept for potential future use.
'use server';

import { z } from 'zod';
import { getPersonalizedRecommendations } from '@/ai/flows/ai-certification-coach-personalized-recommendations';

const recommendationSchema = z.object({
  performanceMetrics: z.string().min(10, 'Please provide more detail on your performance.'),
  certificationGoals: z.string().min(10, 'Please provide more detail on your goals.'),
  skillSet: z.string().min(10, 'Please provide more detail on your skills.'),
  previousActivity: z.string().min(10, 'Please provide more detail on your previous activities.'),
});

export type RecommendationState = {
  message?: string;
  learningPath?: string;
  errors?: {
    performanceMetrics?: string[];
    certificationGoals?: string[];
    skillSet?: string[];
    previousActivity?: string[];
  };
};

export async function generateRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const validatedFields = recommendationSchema.safeParse({
    performanceMetrics: formData.get('performanceMetrics'),
    certificationGoals: formData.get('certificationGoals'),
    skillSet: formData.get('skillSet'),
    previousActivity: formData.get('previousActivity'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Please fill out the form completely.',
    };
  }

  try {
    const result = await getPersonalizedRecommendations(validatedFields.data);
    return {
      message: 'Successfully generated recommendations!',
      learningPath: result.learningPath,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while generating recommendations. Please try again.',
    };
  }
}
