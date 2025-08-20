
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type UserProfile = {
    username: string;
    email: string;
    level: number;
    // class is now calculated, so it's not strictly needed in the type
    // but we can keep it for consistency
    class: string; 
};

// Function to determine class based on level
const getClassFromLevel = (level: number): string => {
    if (level < 10) return "Rookie";
    if (level < 20) return "Hunter";
    if (level < 30) return "Knight";
    if (level < 40) return "Elite Knight";
    if (level < 50) return "Ranger";
    if (level < 60) return "Assassin";
    if (level < 70) return "Mage";
    if (level < 80) return "Archmage";
    if (level < 90) return "Monarch";
    return "Ruler";
};


export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDocRef = doc(db, 'users', currentUser.uid);
                const userDoc = await getDoc(userDocRef);
                if (userDoc.exists()) {
                    const data = userDoc.data() as Omit<UserProfile, 'class'>;
                    const calculatedClass = getClassFromLevel(data.level);
                    setProfile({ ...data, class: calculatedClass });
                } else {
                    console.log("User document not found in Firestore.");
                }
            } else {
                setUser(null);
                setProfile(null);
            }
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (profile) {
            setProfile({ ...profile, [e.target.id]: e.target.value });
        }
    };

    const handleSaveChanges = async () => {
        if (!user || !profile) return;
        setIsSaving(true);
        try {
            const userDocRef = doc(db, 'users', user.uid);
            // Only save fields the user can actually change.
            // Level and class are automated.
            const dataToSave = {
                username: profile.username,
                email: profile.email,
                // level and class are not saved from here.
            };
            await setDoc(userDocRef, dataToSave, { merge: true });
            toast({
                title: 'Success!',
                description: 'Your profile has been updated.',
            });
        } catch (error) {
            console.error("Error updating profile:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to update your profile.',
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">Your Profile</h1>
                <p className="text-muted-foreground mt-2">Manage your account and fitness stats.</p>
            </header>
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={`https://placehold.co/100x100.png?text=${profile?.username?.charAt(0)}`} alt="User Avatar" data-ai-hint="warrior avatar" />
                            <AvatarFallback>{profile?.username?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <Button variant="outline">Change Avatar</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input id="username" value={profile?.username || ''} onChange={handleProfileChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" value={profile?.email || ''} onChange={handleProfileChange} disabled />
                        </div>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="level">Level</Label>
                            <Input id="level" type="number" value={profile?.level || 1} disabled />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="class">Class</Label>
                            <Input id="class" value={profile?.class || 'N/A'} disabled />
                        </div>
                    </div>
                    <Button className="bg-accent hover:bg-accent/90" onClick={handleSaveChanges} disabled={isSaving}>
                        {isSaving ? <Loader2 className="animate-spin" /> : 'Save Changes'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
