'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized workout plans based on user fitness level, goals, and available equipment, drawing inspiration from Solo Leveling's training concepts.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - GeneratePersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - GeneratePersonalizedWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutPlanInputSchema = z.object({
  fitnessLevel: z
    .enum(['Beginner', 'Intermediate', 'Advanced'])
    .describe('The user`s current fitness level.'),
  goals:
    z.string().describe('The user`s fitness goals, e.g., build muscle, lose weight, increase endurance.'),
  equipment:
    z.string().describe('The equipment available to the user, e.g., dumbbells, barbell, bodyweight only.'),
  soloLevelingInspiration: z
    .boolean()
    .describe('Whether to draw inspiration from Solo Leveling training concepts.'),
});
export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('A personalized workout plan tailored to the user`s fitness level, goals, and available equipment. This should be a list of exercises with sets and reps.'),
  dietPlan: z
    .string()
    .describe('A personalized diet plan with options for breakfast, lunch, and dinner. Include both vegetarian and non-vegetarian options if possible.'),
});
export type GeneratePersonalizedWorkoutPlanOutput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: GeneratePersonalizedWorkoutPlanInput
): Promise<GeneratePersonalizedWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPlanPrompt',
  input: {schema: GeneratePersonalizedWorkoutPlanInputSchema},
  output: {schema: GeneratePersonalizedWorkoutPlanOutputSchema},
  prompt: `You are a personal trainer who specializes in creating personalized workout and diet plans.

  Consider the user's fitness level, goals, and available equipment to create a workout and diet plan that is tailored to their needs.

  Fitness Level: {{{fitnessLevel}}}
  Goals: {{{goals}}}
  Equipment: {{{equipment}}}

  {{#if soloLevelingInspiration}}
  Incorporate training concepts from Solo Leveling, such as high-intensity interval training and progressive overload.
  {{/if}}

  Provide a detailed workout plan and a diet plan with breakfast, lunch, and dinner.
  `,
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: GeneratePersonalizedWorkoutPlanInputSchema,
    outputSchema: GeneratePersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
