import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList } from 'lucide-react';

export default function TrackingPage() {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">Workout Log</h1>
                <p className="text-muted-foreground mt-2">Track your completed workouts and monitor progress.</p>
            </header>
            <Card className="flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-4">
                        <ClipboardList className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <CardTitle className="mt-4">Feature Coming Soon</CardTitle>
                    <CardDescription>
                        Advanced workout tracking and data visualization will be available shortly.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Stay tuned, Hunter!</p>
                </CardContent>
            </Card>
        </div>
    )
}
