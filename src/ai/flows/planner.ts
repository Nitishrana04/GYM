
'use server';
/**
 * @fileOverview A flow for generating fitness and diet plans.
 *
 * - generatePlan - A function that creates a personalized plan.
 * - GeneratePlanInput - The input type for the generatePlan function.
 * - GeneratePlanOutput - The return type for the generatePlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePlanInputSchema = z.object({
  planType: z.enum(['workout', 'diet']),
  user: z.object({
    goal: z.string().describe('The user\'s primary fitness goal (e.g., "Build muscle", "Lose weight").'),
    level: z.number().describe('The user\'s current level, indicating their experience.'),
  }),
  dietPreference: z.enum(['veg', 'non-veg']).optional().describe('The user\'s dietary preference, only if the plan type is "diet".'),
});
export type GeneratePlanInput = z.infer<typeof GeneratePlanInputSchema>;

const GeneratePlanOutputSchema = z.object({
  plan: z.string().describe('The detailed, formatted plan as a single block of text. For workouts, include exercise names, sets, reps, and points in brackets like [10pts].'),
});
export type GeneratePlanOutput = z.infer<typeof GeneratePlanOutputSchema>;

export async function generatePlan(input: GeneratePlanInput): Promise<GeneratePlanOutput> {
  return planGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'planGeneratorPrompt',
  input: { schema: GeneratePlanInputSchema },
  output: { schema: GeneratePlanOutputSchema },
  prompt: `You are an expert fitness planner for a gamified app inspired by "Solo Leveling". Users are called "Hunters".

Your task is to generate a {{planType}} plan for a user with the following details:
- Goal: {{user.goal}}
- Level: {{user.level}}
{{#if dietPreference}}- Diet Preference: {{dietPreference}}{{/if}}

**Workout Plan Instructions:**
- Create a list of 5-7 exercises suitable for the user's goal and level.
- Format each exercise on a new line starting with "- ".
- Include sets and reps/duration (e.g., "3x12" or "3x60s").
- Assign points to each exercise based on difficulty, enclosed in brackets (e.g., [10pts], [15pts]). Harder exercises are worth more.
- The plan should be concise and ready to be displayed.

**Diet Plan Instructions:**
- Create a simple, one-day meal plan.
- Include sections for Breakfast, Lunch, Dinner, and Snacks.
- The meals should align with the user's fitness goal and the provided dietary preference ({{dietPreference}}).
- The plan should be formatted as a single block of text with clear headings.

Generate the {{planType}} plan now.`,
});

const planGeneratorFlow = ai.defineFlow(
  {
    name: 'planGeneratorFlow',
    inputSchema: GeneratePlanInputSchema,
    outputSchema: GeneratePlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

    