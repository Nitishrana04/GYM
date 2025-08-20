'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { createWorkoutPlan } from '@/app/actions/generate-workout';

const formSchema = z.object({
  fitnessLevel: z.enum(['Beginner', 'Intermediate', 'Advanced'], { required_error: 'Please select your fitness level.' }),
  goals: z.string().min(10, { message: 'Goals must be at least 10 characters long.' }),
  equipment: z.string().min(3, { message: 'Please list available equipment.' }),
  soloLevelingInspiration: z.boolean().default(false).optional(),
});

export function WorkoutGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessLevel: 'Beginner',
      goals: '',
      equipment: '',
      soloLevelingInspiration: true,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setWorkoutPlan(null);
    
    const result = await createWorkoutPlan(values);
    
    if (result.success && result.data) {
      setWorkoutPlan(result.data);
      toast({
        title: "System Message",
        description: "Your personalized dungeon clear routine is ready.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error || "An unknown error occurred.",
      });
    }
    
    setIsLoading(false);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Workout Parameters</CardTitle>
          <CardDescription>Fill in your details to generate a plan.</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select your rank" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner (E-Rank)</SelectItem>
                        <SelectItem value="Intermediate">Intermediate (C-Rank)</SelectItem>
                        <SelectItem value="Advanced">Advanced (S-Rank)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Defeat a red gate boss, increase strength and speed..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="equipment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Equipment</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Bodyweight, Knight Killer dagger, dumbbells..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="soloLevelingInspiration"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Solo Leveling Inspiration</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Incorporate concepts like high-intensity training and progressive overload.
                      </p>
                    </div>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Generate Plan
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {isLoading && (
        <Card className="p-6 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-accent"/>
            <p className="text-muted-foreground">The System is generating your quest...</p>
        </Card>
      )}

      {workoutPlan && (
        <Card>
            <CardHeader>
                <CardTitle className="text-accent flex items-center gap-2"><Sparkles />Your Daily Quest</CardTitle>
                <CardDescription>Follow this plan to level up. Do not fail.</CardDescription>
            </CardHeader>
            <CardContent>
                <pre className="whitespace-pre-wrap font-body text-sm bg-muted/50 p-4 rounded-md">{workoutPlan}</pre>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
