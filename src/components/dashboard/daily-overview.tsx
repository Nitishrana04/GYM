

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dumbbell, Utensils, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/hooks/use-user';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';


type Exercise = {
    name: string;
    sets: number;
    reps: number | null;
    duration: string | null;
    completed: boolean;
    points: number;
}

type DietLog = {
    morning: string;
    lunch: string;
    dinner: string;
    snacks: string;
};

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
    const { updateProgress, loading: userLoading, hasCompletedQuestToday, logDiet, hasLoggedDietToday } = useUser();
    const [isCompleting, setIsCompleting] = useState(false);
    const [isLoggingDiet, setIsLoggingDiet] = useState(false);
    const [dietLog, setDietLog] = useState<DietLog>({
        morning: '',
        lunch: '',
        dinner: '',
        snacks: ''
    });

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

    const handleDietLogChange = (meal: keyof DietLog, value: string) => {
        setDietLog(prev => ({...prev, [meal]: value}));
    }

    const handleLogDiet = async () => {
        setIsLoggingDiet(true);
        try {
            await logDiet(dietLog);
            toast({
                title: "Diet Log Saved!",
                description: "Your diet for today has been successfully logged.",
            });
        } catch (error) {
             console.error("Failed to log diet:", error);
            let errorMessage = 'Could not save your diet log. Please try again.';
            if (error instanceof Error) {
                errorMessage = error.message;
            }
            toast({
                variant: 'destructive',
                title: 'Error',
                description: errorMessage,
            });
        } finally {
            setIsLoggingDiet(false);
        }
    }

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
                        {hasLoggedDietToday ? (
                             <div className="text-center text-green-500 py-8">
                                <p className='font-bold text-lg'>Diet Logged for Today!</p>
                                <p>You can view your history on the tracking page.</p>
                            </div>
                        ) : (
                            <>
                                <Accordion type="multiple" className="w-full" defaultValue={['morning']}>
                                    <DietAccordionItem meal="morning" title="Morning" plan={initialDietPlan.morning} value={dietLog.morning} onChange={handleDietLogChange} />
                                    <DietAccordionItem meal="lunch" title="Lunch" plan={initialDietPlan.lunch} value={dietLog.lunch} onChange={handleDietLogChange} />
                                    <DietAccordionItem meal="dinner" title="Dinner" plan={initialDietPlan.dinner} value={dietLog.dinner} onChange={handleDietLogChange} />
                                    <DietAccordionItem meal="snacks" title="Snacks" plan={initialDietPlan.snacks} value={dietLog.snacks} onChange={handleDietLogChange} />
                                </Accordion>
                                <div className="flex justify-end pt-4 mt-4 border-t">
                                    <Button onClick={handleLogDiet} disabled={isLoggingDiet || userLoading || hasLoggedDietToday}>
                                        {isLoggingDiet ? <Loader2 className="animate-spin" /> : "Log Full Day's Diet"}
                                    </Button>
                                </div>
                            </>
                        )}
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

interface DietAccordionProps {
    meal: keyof DietLog;
    title: string;
    plan: { veg: string; nonVeg: string };
    value: string;
    onChange: (meal: keyof DietLog, value: string) => void;
}

function DietAccordionItem({ meal, title, plan, value, onChange }: DietAccordionProps) {
    return (
        <AccordionItem value={meal}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent className="space-y-4">
                <div className="p-3 bg-muted/50 rounded-lg text-xs">
                    <h4 className="font-semibold mb-1">Recommended</h4>
                    <p><span className="font-medium text-muted-foreground">Veg:</span> {plan.veg}</p>
                    <p><span className="font-medium text-muted-foreground">Non-Veg:</span> {plan.nonVeg}</p>
                </div>
                 <Textarea 
                    placeholder={`What did you actually have for ${title.toLowerCase()}?`} 
                    value={value}
                    onChange={(e) => onChange(meal, e.target.value)}
                />
            </AccordionContent>
        </AccordionItem>
    )
}
