import { WorkoutGenerator } from '@/components/ai/workout-generator';

export default function GeneratorPage() {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">AI Workout Generator</h1>
                <p className="text-muted-foreground mt-2">Create a personalized workout plan to become an S-Rank Hunter.</p>
            </header>
            <WorkoutGenerator />
        </div>
    );
}
