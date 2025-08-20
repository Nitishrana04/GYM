
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Coins, Loader2 } from "lucide-react";
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

type UserProfile = {
    username: string;
    goal: string;
    points: number;
};

export function DashboardHeader() {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDocRef = doc(db, 'users', currentUser.uid);
                const userDoc = await getDoc(userDocRef);
                if (userDoc.exists()) {
                    setProfile(userDoc.data() as UserProfile);
                }
            } else {
                setUser(null);
                setProfile(null);
            }
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (isLoading) {
        return (
             <header className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16 border-2 border-accent">
                         <AvatarFallback><Loader2 className="animate-spin" /></AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tighter">Welcome!</h1>
                        <p className="text-muted-foreground">Loading your data...</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
                    <Coins className="h-6 w-6 text-yellow-400" />
                    <span className="text-xl font-bold"><Loader2 className="animate-spin h-5 w-5"/></span>
                    <span className="text-sm text-muted-foreground">Points</span>
                </div>
            </header>
        )
    }

    return (
        <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-accent">
                    <AvatarImage src={`https://placehold.co/100x100.png?text=${profile?.username?.charAt(0)}`} alt="User Avatar" data-ai-hint="warrior avatar" />
                    <AvatarFallback>{profile?.username?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-2xl font-bold tracking-tighter">Welcome, {profile?.username || 'Hunter'}!</h1>
                    <p className="text-muted-foreground">Your goal: <Badge variant="outline" className="ml-1 border-accent text-accent">{profile?.goal || 'Not Set'}</Badge></p>
                </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-card border rounded-lg">
                <Coins className="h-6 w-6 text-yellow-400" />
                <span className="text-xl font-bold">{profile?.points?.toLocaleString() || 0}</span>
                <span className="text-sm text-muted-foreground">Points</span>
            </div>
        </header>
    );
}
