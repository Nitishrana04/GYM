
'use client';

import { UserProgress } from "@/components/admin/user-progress";
import { useState, useEffect, use } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, collection, query, orderBy, limit, getDocs, Timestamp, documentId } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';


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
  const { userId } = use(params);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutLog[]>([]);
  const [dietHistory, setDietHistory] = useState<DietLog[]>([]);
  const [redemptionHistory, setRedemptionHistory] = useState<RedemptionLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) return;
      setLoading(true);

      try {
        // Fetch user profile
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
            status: 'Active' // Assume active for now
          });
        } else {
            throw new Error("User not found");
        }

        // Fetch workout history
        const workoutQuery = query(collection(db, `users/${userId}/workoutHistory`));
        const workoutSnapshot = await getDocs(workoutQuery);
        const workouts = workoutSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkoutLog));
        // Sort client-side to avoid index issues
        workouts.sort((a, b) => b.completedAt.toDate().getTime() - a.completedAt.toDate().getTime());
        setWorkoutHistory(workouts);
        
        // Fetch latest diet log
        const dietQuery = query(collection(db, `users/${userId}/dietHistory`), orderBy(documentId(), 'desc'), limit(1));
        const dietSnapshot = await getDocs(dietQuery);
        const diets = dietSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as DietLog));
        setDietHistory(diets);

        // Fetch redemption history
        const redemptionQuery = query(collection(db, `users/${userId}/redemptions`), orderBy("redeemedAt", "desc"));
        const redemptionSnapshot = await getDocs(redemptionQuery);
        const redemptions = redemptionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RedemptionLog));
        setRedemptionHistory(redemptions);


      } catch (error) {
        console.error("Error fetching user progress data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);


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
