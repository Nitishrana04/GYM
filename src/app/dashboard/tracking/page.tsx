'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { cn } from '@/lib/utils';

// Mock data representing the current user's assigned workout plan.
// This would typically be fetched for the logged-in user.
const currentUserWorkout = [
    { name: "Push-ups", sets: "Daily", reps: "100", duration: null, completed: true },
    { name: "Sit-ups", sets: "Daily", reps: "100", duration: null, completed: true },
    { name: "Squats", sets: "Daily", reps: "100", duration: null, completed: false },
    { name: "Running", sets: "Daily", reps: "10km", duration: "60 min", completed: false },
];


export default function TrackingPage() {
    const [completedExercises, setCompletedExercises] = useState(
        new Set(currentUserWorkout.filter(ex => ex.completed).map(ex => ex.name))
    );

    const handleToggleCompletion = (exerciseName: string) => {
        setCompletedExercises(prev => {
            const newSet = new Set(prev);
            if (newSet.has(exerciseName)) {
                newSet.delete(exerciseName);
            } else {
                newSet.add(exerciseName);
            }
            return newSet;
        });
    };
    
    const progressPercentage = (completedExercises.size / currentUserWorkout.length) * 100;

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
                        {completedExercises.size} of {currentUserWorkout.length} exercises completed. Keep going, Hunter!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Progress value={progressPercentage} className="h-4" />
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
                            {currentUserWorkout.map((exercise) => (
                                <TableRow key={exercise.name} className={cn(completedExercises.has(exercise.name) && 'bg-muted/50')}>
                                    <TableCell className="text-center">
                                        <Checkbox
                                            id={`ex-${exercise.name}`}
                                            checked={completedExercises.has(exercise.name)}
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
