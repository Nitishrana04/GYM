'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Award, Star, Trophy } from "lucide-react";

export function Rewards() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Trophy /> Rewards & Gamification</CardTitle>
                <CardDescription>Stay motivated, unlock achievements!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <h4 className="text-sm font-medium">Daily Streak</h4>
                        <span className="text-sm font-bold text-accent">5 Days</span>
                    </div>
                    <Progress value={71} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Complete today's tasks to keep the streak!</p>
                </div>
                
                <div>
                    <h4 className="text-sm font-medium mb-2">Points</h4>
                    <div className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
                        <span className="text-muted-foreground">Earned Today</span>
                        <span className="font-bold flex items-center gap-1">+50 <Star className="h-4 w-4 text-yellow-400" /></span>
                    </div>
                     <div className="flex justify-between items-center p-3 mt-2 bg-muted/50 rounded-md">
                        <span className="text-muted-foreground">Total Balance</span>
                        <span className="font-bold flex items-center gap-1">1,250 <Star className="h-4 w-4 text-yellow-400" /></span>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-medium mb-2">Badges Unlocked</h4>
                    <div className="flex gap-4">
                        <div className="flex flex-col items-center text-center gap-1 text-xs p-2 border rounded-md bg-muted/50 w-full">
                            <Award className="h-6 w-6 text-yellow-600" />
                            <span>Beginner</span>
                        </div>
                         <div className="flex flex-col items-center text-center gap-1 text-xs p-2 border rounded-md bg-muted/50 w-full">
                            <Award className="h-6 w-6 text-slate-400" />
                            <span>Pro</span>
                        </div>
                         <div className="flex flex-col items-center text-center gap-1 text-xs p-2 border rounded-md bg-muted/20 w-full opacity-50">
                            <Award className="h-6 w-6" />
                            <span>Master</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
