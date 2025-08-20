'use server';

import { generatePersonalizedWorkoutPlan, type GeneratePersonalizedWorkoutPlanInput } from '@/ai/flows/generate-personalized-workout-plan';

export async function createWorkoutPlan(input: GeneratePersonalizedWorkoutPlanInput) {
  try {
    const result = await generatePersonalizedWorkoutPlan(input);
    return { success: true, data: result.workoutPlan };
  } catch (error) {
    console.error('Error generating workout plan:', error);
    return { success: false, error: 'Failed to generate workout plan. Please try again later.' };
  }
}
