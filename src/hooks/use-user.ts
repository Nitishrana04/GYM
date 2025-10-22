

'use client';

import { useState, useEffect, useCallback } from 'react';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, increment, writeBatch, serverTimestamp, Timestamp, updateDoc, collection, addDoc } from 'firebase/firestore';

type WorkoutExercise = {
    name: string;
    sets: number;
    reps: number | null;
    duration: string | null;
};

export type UserProfile = {
    uid: string;
    username: string;
    email: string;
    level: number;
    points: number;
    streak: number;
    goal: string;
    subscription: 'bronze' | 'silver' | 'gold';
    lastCompletedQuest?: Timestamp;
    lastLoggedDiet?: Timestamp;
};

type DietLog = {
    morning: string;
    lunch: string;
    dinner: string;
    snacks: string;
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

function isSameDay(d1: Date, d2: Date) {
    return d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate();
}


export function useUser() {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchUserProfile = useCallback(async (firebaseUser: FirebaseUser) => {
        setLoading(true);
        try {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                const userData = userDoc.data() as UserProfile;
                 // Ensure subscription field exists for older users
                if (!userData.subscription) {
                    userData.subscription = 'bronze';
                }
                setProfile(userData);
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

    const updateProgress = async (pointsEarned: number, exercises: WorkoutExercise[]) => {
        if (!user || !profile) {
            throw new Error("User not authenticated or profile not loaded.");
        }
        
        if (hasCompletedQuestToday) {
            throw new Error("You have already completed the daily quest today.");
        }

        const batch = writeBatch(db);
        const userDocRef = doc(db, 'users', user.uid);
        
        const newPoints = profile.points + pointsEarned;
        const newLevel = Math.floor(newPoints / POINTS_PER_LEVEL) + 1;

        const updates: any = {
            points: increment(pointsEarned),
            streak: increment(1),
            lastCompletedQuest: serverTimestamp(),
        };

        if (newLevel > profile.level) {
            updates.level = newLevel;
        }

        batch.update(userDocRef, updates);

        const today = new Date();
        const historyId = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        const historyDocRef = doc(db, `users/${user.uid}/workoutHistory`, historyId);

        batch.set(historyDocRef, {
            completedAt: serverTimestamp(),
            pointsEarned,
            exercises: exercises,
        });

        await batch.commit();
        
        await fetchUserProfile(user);
    };

    const logDiet = async (dietLog: DietLog) => {
        if (!user || !profile) {
            throw new Error("User not authenticated or profile not loaded.");
        }

        if (hasLoggedDietToday) {
            throw new Error("You have already logged your diet today.");
        }

        const batch = writeBatch(db);
        const userDocRef = doc(db, 'users', user.uid);

        batch.update(userDocRef, { lastLoggedDiet: serverTimestamp() });

        const today = new Date();
        const historyId = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        const dietHistoryDocRef = doc(db, `users/${user.uid}/dietHistory`, historyId);

        batch.set(dietHistoryDocRef, {
            loggedAt: serverTimestamp(),
            ...dietLog,
        });

        await batch.commit();
        await fetchUserProfile(user);
    };

    const redeemPoints = async (pointsToRedeem: number, upiId: string) => {
        if (!user || !profile) {
            throw new Error("User not authenticated or profile not loaded.");
        }
        if (profile.subscription !== 'gold') {
            throw new Error("Point redemption is only available for Gold Plan members.");
        }
        if (profile.points < pointsToRedeem) {
            throw new Error("Insufficient points.");
        }

        const batch = writeBatch(db);
        const userDocRef = doc(db, 'users', user.uid);
        
        // 1. Decrement user points
        batch.update(userDocRef, {
            points: increment(-pointsToRedeem)
        });

        // 2. Create a redemption request document
        const redemptionRequestRef = doc(collection(db, "redemptionRequests"));
        batch.set(redemptionRequestRef, {
            userId: user.uid,
            username: profile.username,
            pointsRedeemed: pointsToRedeem,
            upiId: upiId,
            requestedAt: serverTimestamp(),
            status: "pending", // initial status
        });

        await batch.commit();
        
        // Refresh user profile to show updated points
        await fetchUserProfile(user);
    };


    const hasCompletedQuestToday = profile?.lastCompletedQuest ? isSameDay(profile.lastCompletedQuest.toDate(), new Date()) : false;
    const hasLoggedDietToday = profile?.lastLoggedDiet ? isSameDay(profile.lastLoggedDiet.toDate(), new Date()) : false;


    return { user, profile, loading, updateProgress, getClassFromLevel, hasCompletedQuestToday, logDiet, hasLoggedDietToday, redeemPoints };
}
