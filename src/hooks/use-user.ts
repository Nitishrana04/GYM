
'use client';

import { useState, useEffect, useCallback } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, increment } from 'firebase/firestore';

export type UserProfile = {
    uid: string;
    username: string;
    email: string;
    level: number;
    points: number;
    streak: number;
    goal: string;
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

// Define how many points are needed to level up
const POINTS_PER_LEVEL = 100;

export function useUser() {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchUserProfile = useCallback(async (firebaseUser: FirebaseUser) => {
        try {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                setProfile(userDoc.data() as UserProfile);
            } else {
                console.log("User document not found in Firestore.");
                setProfile(null);
            }
        } catch (error) {
            console.error("Error fetching user profile:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser);
                fetchUserProfile(firebaseUser);
            } else {
                setUser(null);
                setProfile(null);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [fetchUserProfile]);

    const updateProgress = async (pointsEarned: number) => {
        if (!user || !profile) {
            throw new Error("User not authenticated or profile not loaded.");
        }

        const userDocRef = doc(db, 'users', user.uid);
        
        const newPoints = profile.points + pointsEarned;
        const newLevel = Math.floor(newPoints / POINTS_PER_LEVEL) + 1;

        const updates: any = {
            points: increment(pointsEarned),
            streak: increment(1),
        };

        if (newLevel > profile.level) {
            updates.level = newLevel;
        }

        await setDoc(userDocRef, updates, { merge: true });
        
        // Refetch profile to update UI with latest data
        await fetchUserProfile(user);
    };

    return { user, profile, loading, updateProgress, getClassFromLevel };
}
