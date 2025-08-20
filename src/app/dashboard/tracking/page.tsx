
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useUser } from '@/hooks/use-user';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';


const currentUserWorkout = [
    { name: "Push-ups", sets: "Daily", reps: "100", duration: null, completed: false, points: 10 },
    { name: "Sit-ups", sets: "Daily", reps: "100", duration: null, completed: false, points: 10 },
    { name: "Squats", sets: "Daily", reps: "100", duration: null, completed: false, points: 10 },
    { name: "Running", sets: "Daily", reps: "10km", duration: "60 min", completed: false, points: 20 },
];


export default function TrackingPage() {
    const { updateProgress, loading: userLoading } = useUser();
    const { toast } = useToast();
    const [workout, setWorkout] = useState(currentUserWorkout);
    const [isCompleting, setIsCompleting] = useState(false);

    const completedExercises = workout.filter(ex => ex.completed);
    const allCompleted = completedExercises.length === workout.length;

    const handleToggleCompletion = (exerciseName: string) => {
        setWorkout(prev => 
            prev.map(ex => 
                ex.name === exerciseName ? { ...ex, completed: !ex.completed } : ex
            )
        );
    };

    const handleCompleteQuest = async () => {
        if (!allCompleted) return;
        setIsCompleting(true);
        const pointsEarned = completedExercises.reduce((total, ex) => total + ex.points, 0);
        
        try {
            await updateProgress(pointsEarned);
            toast({
                title: "Daily Quest Complete!",
                description: `You've earned ${pointsEarned} points and increased your streak!`,
            });
            // Optionally reset for the next day or disable the button
        } catch (error) {
            console.error("Failed to update progress:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not save your progress. Please try again.',
            });
        } finally {
            setIsCompleting(false);
        }
    };
    
    const progressPercentage = (completedExercises.length / workout.length) * 100;

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">Daily Quest Log</h1>
                <p className="text-muted-foreground mt-2">Track your completed exercises and monitor progress.</p>
            </header>
            
            <Card>
                <CardHeader>
                    <CardTitle>Today's Progress</CardTitle>
                    <CardDescription>
                        {completedExercises.length} of {workout.length} exercises completed. Keep going, Hunter!
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Progress value={progressPercentage} className="h-4" />
                     {allCompleted && (
                        <div className="flex justify-end pt-4">
                            <Button onClick={handleCompleteQuest} disabled={isCompleting || userLoading}>
                                {isCompleting ? <Loader2 className="animate-spin" /> : "Complete Daily Quest"}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Assigned Workout</CardTitle>
                    <CardDescription>Mark each exercise as complete once you're done.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Status</TableHead>
                                <TableHead>Exercise</TableHead>
                                <TableHead>Sets</TableHead>
                                <TableHead>Reps/Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {workout.map((exercise) => (
                                <TableRow key={exercise.name} className={cn(exercise.completed && 'bg-muted/50')}>
                                    <TableCell className="text-center">
                                        <Checkbox
                                            id={`ex-${exercise.name}`}
                                            checked={exercise.completed}
                                            onCheckedChange={() => handleToggleCompletion(exercise.name)}
                                            aria-label={`Mark ${exercise.name} as complete`}
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">{exercise.name}</TableCell>
                                    <TableCell>{exercise.sets}</TableCell>
                                    <TableCell>{exercise.duration || exercise.reps}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
