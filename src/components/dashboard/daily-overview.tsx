

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dumbbell, Utensils, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { Label } from '../ui/label';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/hooks/use-user';


type Exercise = {
    name: string;
    sets: number;
    reps: number | null;
    duration: string | null;
    completed: boolean;
    points: number;
}

const initialWorkoutPlan: Exercise[] = [
    { name: "Jumping Jacks", sets: 3, reps: 20, duration: null, completed: false, points: 5 },
    { name: "Push-ups", sets: 3, reps: 15, duration: null, completed: false, points: 10 },
    { name: "Squats", sets: 4, reps: 12, duration: null, completed: false, points: 10 },
    { name: "Plank", sets: 3, reps: null, duration: "60s", completed: false, points: 15 },
];

const initialDietPlan = {
    morning: { veg: "Oatmeal with fruits", nonVeg: "Scrambled Eggs" },
    lunch: { veg: "Quinoa Salad", nonVeg: "Grilled Chicken Salad" },
    dinner: { veg: "Lentil Soup", nonVeg: "Fish with Veggies" },
    snacks: { veg: "Yogurt", nonVeg: "Protein Shake" },
};

export function DailyOverview() {
    const [workoutPlan, setWorkoutPlan] = useState<Exercise[]>(initialWorkoutPlan);
    const { toast } = useToast();
    const { updateProgress, loading: userLoading, hasCompletedQuestToday } = useUser();
    const [isCompleting, setIsCompleting] = useState(false);

    const allExercisesCompleted = workoutPlan.every(ex => ex.completed);

    const handleToggleCompletion = (exerciseName: string) => {
        setWorkoutPlan(prevPlan => 
            prevPlan.map(ex => 
                ex.name === exerciseName ? { ...ex, completed: !ex.completed } : ex
            )
        );
    };
    
    const handleCompleteQuest = async () => {
        if (!allExercisesCompleted) return;
        setIsCompleting(true);
        const pointsEarned = workoutPlan.reduce((total, ex) => total + (ex.points || 0), 0);
        const completedExercises = workoutPlan.filter(ex => ex.completed);
    
        try {
            await updateProgress(pointsEarned, completedExercises);
            toast({
                title: "Daily Quest Complete!",
                description: `You've earned ${pointsEarned} points and your streak continues!`,
            });
            // The button will be disabled automatically by `hasCompletedQuestToday`
        } catch (error) {
            console.error("Failed to update progress:", error);
            let errorMessage = 'Could not save your progress. Please try again.';
            if (error instanceof Error) {
                errorMessage = error.message;
            }
            toast({
                variant: 'destructive',
                title: 'Error',
                description: errorMessage,
            });
        } finally {
            setIsCompleting(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Today's Plan</CardTitle>
                <CardDescription>Your daily workout and diet objectives.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="workout" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="workout"><Dumbbell className="mr-2 h-4 w-4" />Workout</TabsTrigger>
                        <TabsTrigger value="diet"><Utensils className="mr-2 h-4 w-4" />Diet</TabsTrigger>
                    </TabsList>
                    <TabsContent value="workout" className="mt-4">
                        {hasCompletedQuestToday ? (
                             <div className="text-center text-green-500 py-8">
                                <p className='font-bold text-lg'>Daily Quest Completed!</p>
                                <p>Come back tomorrow for a new challenge.</p>
                            </div>
                        ) : workoutPlan.length > 0 ? (
                            <>
                                <ul className="space-y-3">
                                    {workoutPlan.map(ex => (
                                        <li key={ex.name} className={cn("p-3 rounded-md flex items-center gap-4 transition-colors", ex.completed ? 'bg-muted/50' : '')}>
                                            <Checkbox id={`ov-ex-${ex.name}`} checked={ex.completed} onCheckedChange={() => handleToggleCompletion(ex.name)} />
                                            <label htmlFor={`ov-ex-${ex.name}`} className="flex-1 grid grid-cols-4 items-center gap-2 cursor-pointer">
                                                <span className="font-medium col-span-2">{ex.name}</span>
                                                <span className="text-sm text-muted-foreground">{ex.sets} sets</span>
                                                <span className="text-sm text-muted-foreground">{ex.reps ? `${ex.reps} reps` : ex.duration}</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                                {allExercisesCompleted && (
                                    <div className="flex justify-end pt-4 mt-4 border-t">
                                        <Button onClick={handleCompleteQuest} disabled={isCompleting || userLoading || hasCompletedQuestToday}>
                                           {isCompleting ? <Loader2 className="animate-spin" /> : "Complete Daily Quest"}
                                        </Button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center text-muted-foreground py-8">
                                <p>No workout assigned for today.</p>
                                <Button variant="link">Generate a new workout</Button>
                            </div>
                        )}
                    </TabsContent>
                    <TabsContent value="diet" className="mt-4 space-y-4">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <MealCard title="Morning" meal={initialDietPlan.morning} />
                            <MealCard title="Lunch" meal={initialDietPlan.lunch} />
                            <MealCard title="Dinner" meal={initialDietPlan.dinner} />
                            <MealCard title="Snacks" meal={initialDietPlan.snacks} />
                         </div>
                         <div className="space-y-2 pt-4 border-t">
                            <Label htmlFor='diet-log' className="text-sm font-medium">Log what you actually ate (optional):</Label>
                            <Textarea 
                                id="diet-log" 
                                placeholder="e.g., I had a salad with grilled chicken for lunch..."
                            />
                         </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function MealCard({ title, meal }: { title: string, meal: { veg: string, nonVeg: string }}) {
    return (
        <div className="p-3 bg-muted/50 rounded-lg">
            <h4 className="font-semibold text-sm mb-1">{title}</h4>
            <div className="text-xs text-muted-foreground space-y-1">
                <p><span className="font-medium">Veg:</span> {meal.veg}</p>
                <p><span className="font-medium">Non-Veg:</span> {meal.nonVeg}</p>
            </div>
        </div>
    )
}
