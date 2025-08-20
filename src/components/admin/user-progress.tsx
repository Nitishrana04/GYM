
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dumbbell, Utensils, ArrowLeft } from "lucide-react";
import Link from 'next/link';

// Types based on mock data structure
type User = {
  id: string;
  name: string;
  email: string;
  goal: string;
  status: 'Active' | 'Inactive';
  level: number;
  lastActive: string;
};

type Exercise = {
  name: string;
  sets: string;
  reps: string;
  duration: string | null;
  completed: boolean;
};

type WorkoutPlan = Exercise[];

type DietPlan = {
  breakfast: { veg: string; nonVeg: string };
  lunch: { veg: string; nonVeg: string };
  dinner: { veg: string; nonVeg: string };
  snacks: { veg: string; nonVeg: string };
};

interface UserProgressProps {
  user: User;
  workout: WorkoutPlan;
  diet: DietPlan;
}

export function UserProgress({ user, workout, diet }: UserProgressProps) {
  const completedCount = workout.filter(ex => ex.completed).length;
  const progressPercentage = (completedCount / workout.length) * 100;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <header className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
            <Link href="/admin/dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <div>
            <h1 className="text-4xl font-bold tracking-tighter">User Progress</h1>
            <p className="text-muted-foreground mt-1">Viewing report for {user.name}.</p>
        </div>
      </header>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
            <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-16 w-16">
                    <AvatarImage src={`https://placehold.co/100x100.png`} alt={user.name} data-ai-hint="warrior avatar" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-2xl">{user.name} (Lvl. {user.level})</CardTitle>
                    <CardDescription>{user.email}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Status</h3>
                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={user.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/40' : ''}>
                        {user.status}
                    </Badge>
                </div>
                <div>
                    <h3 className="font-semibold">Goal</h3>
                    <p className="text-muted-foreground">{user.goal}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Last Active</h3>
                    <p className="text-muted-foreground">{user.lastActive}</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Daily Progress</h3>
                    <div className="w-full bg-muted rounded-full h-2.5 mt-2">
                        <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                     <p className="text-xs text-muted-foreground mt-1">{completedCount} of {workout.length} exercises completed today.</p>
                </div>
            </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Dumbbell /> Assigned Workout</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Exercise</TableHead>
                            <TableHead>Sets</TableHead>
                            <TableHead>Reps/Time</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {workout.map(exercise => (
                            <TableRow key={exercise.name}>
                            <TableCell className="font-medium">{exercise.name}</TableCell>
                            <TableCell>{exercise.sets}</TableCell>
                            <TableCell>{exercise.duration || exercise.reps}</TableCell>
                            <TableCell>
                                <Badge variant={exercise.completed ? "default" : "secondary"} className={exercise.completed ? "bg-green-600/20 text-green-400 border-green-600/40" : ""}>
                                    {exercise.completed ? 'Completed' : 'Pending'}
                                </Badge>
                            </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Utensils /> Assigned Diet</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                    <MealPlanCard title="Breakfast" meal={diet.breakfast} />
                    <MealPlanCard title="Lunch" meal={diet.lunch} />
                    <MealPlanCard title="Dinner" meal={diet.dinner} />
                    <MealPlanCard title="Snacks" meal={diet.snacks} />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}

function MealPlanCard({ title, meal }: { title: string, meal: { veg: string, nonVeg: string }}) {
    return (
        <div className="p-4 bg-muted/50 rounded-lg">
            <h4 className="font-semibold mb-2">{title}</h4>
            <div className="text-sm space-y-2">
                <p><span className="font-medium text-muted-foreground">Veg:</span> {meal.veg}</p>
                <p><span className="font-medium text-muted-foreground">Non-Veg:</span> {meal.nonVeg}</p>
            </div>
        </div>
    )
}
