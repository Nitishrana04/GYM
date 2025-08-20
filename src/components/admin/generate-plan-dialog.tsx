
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dumbbell, Utensils, Sparkles, Loader2, Salad } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

type User = {
  uid: string;
  username: string;
  email: string;
  goal: string;
  level: number;
};

interface GeneratePlanDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    user: User | null;
}

export function GeneratePlanDialog({ isOpen, setIsOpen, user }: GeneratePlanDialogProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [workoutPlan, setWorkoutPlan] = useState('');
    const [dietPlan, setDietPlan] = useState('');
    const [dietType, setDietType] = useState<'veg' | 'non-veg'>('veg');

    const handleGenerateWorkout = async () => {
        setIsGenerating(true);
        // TODO: Call AI workout generation flow
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI delay
        setWorkoutPlan("Placeholder AI workout plan:\n- 3x12 Squats\n- 3x15 Push-ups\n- 3x60s Plank");
        setIsGenerating(false);
    }
    
    const handleGenerateDiet = async () => {
        setIsGenerating(true);
        // TODO: Call AI diet generation flow
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI delay
        setDietPlan(`Placeholder AI ${dietType} diet plan:\n- Breakfast: Oatmeal\n- Lunch: Quinoa Salad\n- Dinner: Lentil Soup`);
        setIsGenerating(false);
    }
    
    // Reset state when dialog closes
    const handleOpenChange = (open: boolean) => {
        if (!open) {
            setWorkoutPlan('');
            setDietPlan('');
        }
        setIsOpen(open);
    }
    
    const handleAssignPlan = () => {
        // TODO: Implement logic to save the generated plans to the user's document
        console.log(`Assigning plan to ${user?.username}`);
        handleOpenChange(false);
    }


    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Generate Plan for {user?.username}</DialogTitle>
                    <DialogDescription>
                        Use AI to create a personalized workout and diet plan.
                    </DialogDescription>
                </DialogHeader>
                
                <Tabs defaultValue="workout" className="w-full mt-4">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="workout"><Dumbbell className="mr-2 h-4 w-4" />Workout</TabsTrigger>
                        <TabsTrigger value="diet"><Utensils className="mr-2 h-4 w-4" />Diet</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="workout" className="mt-4 space-y-4">
                        <div className="p-4 border rounded-lg space-y-2">
                            <h4 className="font-semibold">User Details</h4>
                            <p className="text-sm text-muted-foreground">
                                <span className="font-medium text-foreground">Goal:</span> {user?.goal} | <span className="font-medium text-foreground">Level:</span> {user?.level}
                            </p>
                        </div>
                        <Button onClick={handleGenerateWorkout} disabled={isGenerating} className="w-full">
                            {isGenerating ? <Loader2 className="animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                            Generate Workout Plan
                        </Button>
                        <Textarea 
                            placeholder="AI-generated workout plan will appear here..."
                            value={workoutPlan}
                            onChange={(e) => setWorkoutPlan(e.target.value)}
                            rows={8}
                            className="text-sm"
                        />
                    </TabsContent>
                    
                    <TabsContent value="diet" className="mt-4 space-y-4">
                         <div className="p-4 border rounded-lg space-y-4">
                            <h4 className="font-semibold">Dietary Preference</h4>
                             <RadioGroup defaultValue="veg" value={dietType} onValueChange={(value) => setDietType(value as 'veg' | 'non-veg')}>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="veg" id="veg" />
                                    <Label htmlFor="veg" className="flex items-center gap-2"><Salad />Vegetarian</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="non-veg" id="non-veg" />
                                    <Label htmlFor="non-veg" className="flex items-center gap-2"><Dumbbell />Non-Vegetarian</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <Button onClick={handleGenerateDiet} disabled={isGenerating} className="w-full">
                            {isGenerating ? <Loader2 className="animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                            Generate Diet Plan
                        </Button>
                        <Textarea 
                            placeholder="AI-generated diet plan will appear here..."
                            value={dietPlan}
                            onChange={(e) => setDietPlan(e.target.value)}
                            rows={8}
                            className="text-sm"
                        />
                    </TabsContent>
                </Tabs>
                
                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleAssignPlan}>Assign Plan</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
