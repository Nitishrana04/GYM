'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Flame, Shield } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const leaderboard = [
    { name: "Cha Hae-In", streak: 21, avatar: "https://placehold.co/40x40.png" },
    { name: "Baek Yoon-Ho", streak: 15, avatar: "https://placehold.co/40x40.png" },
    { name: "Choi Jong-In", streak: 12, avatar: "https://placehold.co/40x40.png" },
];

export function Community() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users /> Community</CardTitle>
                <CardDescription>Join challenges and see how you rank.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-semibold flex items-center gap-2"><Shield /> Today's Challenge</h4>
                            <p className="text-sm text-muted-foreground">Complete 10,000 steps today.</p>
                        </div>
                        <Button variant="outline">Join Now</Button>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Leaderboard (Top 3)</h4>
                    <ul className="space-y-3">
                        {leaderboard.map((user, index) => (
                            <li key={user.name} className="flex items-center justify-between p-2 bg-muted/50 rounded-md">
                               <div className="flex items-center gap-3">
                                    <span className="font-bold text-lg text-muted-foreground w-4">{index + 1}</span>
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={user.avatar} data-ai-hint="warrior avatar" />
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium text-sm">{user.name}</span>
                               </div>
                                <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                                    {user.streak} <Flame size={14} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
