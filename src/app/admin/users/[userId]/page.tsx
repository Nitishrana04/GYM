
'use client';

import { UserProgress } from "@/components/admin/user-progress";
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, orderBy, getDocs, Timestamp } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";


export type UserProfile = {
  uid: string;
  username: string;
  email: string;
  goal: string;
  level: number;
  points: number;
  lastCompletedQuest?: Timestamp;
  lastLoggedDiet?: Timestamp;
  role: 'user' | 'admin';
  status: 'Active' | 'Inactive'; // For compatibility with existing components
  subscription: 'bronze' | 'silver' | 'gold';
};

export type WorkoutLog = {
  id: string;
  completedAt: Timestamp;
  exercises: { name: string; sets: string; reps: string; duration: string | null }[];
};

export type DietLog = {
    id: string;
    loggedAt: Timestamp;
    morning: string;
    lunch: string;
    dinner: string;
    snacks: string;
};

export type RedemptionLog = {
    id: string;
    redeemedAt: Timestamp;
    pointsRedeemed: number;
};


export default function UserProgressPage({ params }: { params: { userId: string } }) {
  const { userId } = params;
  const [user, setUser] = useState<UserProfile | null>(null);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutLog[]>([]);
  const [dietHistory, setDietHistory] = useState<DietLog[]>([]);
  const [redemptionHistory, setRedemptionHistory] = useState<RedemptionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) return;
      setLoading(true);

      try {
        const userDocRef = doc(db, 'users', userId);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setUser({
            uid: userDoc.id,
            username: userData.username,
            email: userData.email,
            goal: userData.goal,
            level: userData.level,
            points: userData.points,
            lastCompletedQuest: userData.lastCompletedQuest,
            lastLoggedDiet: userData.lastLoggedDiet,
            role: userData.role,
            status: 'Active',
            subscription: userData.subscription || 'bronze',
          });
        } else {
          throw new Error("User not found");
        }

        const workoutQuery = query(collection(db, `users/${userId}/workoutHistory`), orderBy("completedAt", "desc"));
        const dietQuery = query(collection(db, `users/${userId}/dietHistory`), orderBy("loggedAt", "desc"));
        const redemptionQuery = query(collection(db, `users/${userId}/redemptions`), orderBy("redeemedAt", "desc"));

        // Using Promise.allSettled to avoid failing all if one fails
        const results = await Promise.allSettled([
          getDocs(workoutQuery),
          getDocs(dietQuery),
          getDocs(redemptionQuery),
        ]);
        
        if (results[0].status === 'fulfilled') {
            const workoutSnapshot = results[0].value;
            const workouts = workoutSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkoutLog));
            setWorkoutHistory(workouts);
        } else {
            console.error("Error fetching workout history:", results[0].reason);
        }

        if (results[1].status === 'fulfilled') {
            const dietSnapshot = results[1].value;
            const diets = dietSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DietLog));
            setDietHistory(diets);
        } else {
            console.error("Error fetching diet history:", results[1].reason);
        }
        
        if (results[2].status === 'fulfilled') {
            const redemptionSnapshot = results[2].value;
            const redemptions = redemptionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RedemptionLog));
            setRedemptionHistory(redemptions);
        } else {
             console.error("Error fetching redemption history:", results[2].reason);
        }

      } catch (error) {
        console.error("Error fetching user progress data:", error);
        toast({
            variant: "destructive",
            title: "Failed to load user data",
            description: "Could not fetch some user details. Check permissions."
        })
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, toast]);


  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">User not found</h1>
        <p>Could not find the requested user data.</p>
      </div>
    );
  }

  return <UserProgress user={user} workout={workoutHistory} diet={dietHistory} redemptions={redemptionHistory} />;
}
