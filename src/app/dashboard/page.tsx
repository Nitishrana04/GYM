import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Lightbulb, Dumbbell, User } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">Welcome, Hunter</h1>
                <p className="text-muted-foreground mt-2">Ready to conquer today&apos;s quests? Here&apos;s your command center.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-accent/30 hover:border-accent transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">AI Workout Generator</CardTitle>
                        <Lightbulb className="h-4 w-4 text-accent" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">New Plan</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Generate a custom workout plan.
                        </p>
                    </CardContent>
                    <CardFooter>
                         <Button asChild className="w-full bg-accent hover:bg-accent/90">
                            <Link href="/dashboard/generator">Generate</Link>
                        </Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Track Progress</CardTitle>
                        <Dumbbell className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Log Workout</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Record your sets, reps, and weights.
                        </p>
                    </CardContent>
                    <CardFooter>
                         <Button asChild className="w-full" variant="secondary">
                            <Link href="/dashboard/tracking">Start Tracking</Link>
                        </Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Your Profile</CardTitle>
                        <User className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Update Info</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Keep your goals and stats current.
                        </p>
                    </CardContent>
                     <CardFooter>
                         <Button asChild className="w-full" variant="secondary">
                            <Link href="/dashboard/profile">View Profile</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
