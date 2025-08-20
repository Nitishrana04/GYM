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
  height: z.string().describe('The user`s height in centimeters.'),
  weight: z.string().describe('The user`s weight in kilograms.'),
});
export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const ExerciseSchema = z.object({
  name: z.string().describe('The name of the exercise.'),
  sets: z.string().describe('The number of sets for the exercise.'),
  reps: z.string().describe('The number of repetitions per set.'),
  duration: z.string().optional().describe('The duration of the exercise, if applicable (e.g., for cardio).'),
});

const MealSchema = z.object({
  veg: z.string().describe('The vegetarian option for the meal.'),
  nonVeg: z.string().describe('The non-vegetarian option for the meal.'),
});

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.array(ExerciseSchema).describe('A list of exercises for the personalized workout plan.'),
  dietPlan: z.object({
    breakfast: MealSchema,
    lunch: MealSchema,
    dinner: MealSchema,
    snacks: MealSchema,
  }).describe('A personalized diet plan with options for breakfast, lunch, dinner, and snacks. Include both vegetarian and non-vegetarian options.'),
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
  prompt: `You are a world-class personal trainer and nutritionist who specializes in creating personalized workout and diet plans.

  Your task is to generate a detailed workout plan and a comprehensive diet plan based on the user's profile.

  User Profile:
  - Fitness Level: {{{fitnessLevel}}}
  - Goals: {{{goals}}}
  - Height: {{{height}}}
  - Weight: {{{weight}}}
  - Available Equipment: {{{equipment}}}

  {{#if soloLevelingInspiration}}
  The user is inspired by Solo Leveling. Incorporate high-intensity training concepts, the idea of a "daily quest," and a tone that is motivating and epic.
  {{/if}}

  Instructions:
  1.  **Workout Plan:** Create a list of exercises. For each exercise, provide the name, number of sets, and number of reps. If it's a cardio or timed exercise, include the duration.
  2.  **Diet Plan:** Create a diet plan with options for Breakfast, Lunch, Dinner, and Snacks. For each meal, provide both a vegetarian and a non-vegetarian option.

  Generate the response in the structured format defined by the output schema.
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
