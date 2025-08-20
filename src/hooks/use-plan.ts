
'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, Timestamp } from 'firebase/firestore';

export type Plan = {
  date: Timestamp;
  workoutPlan: string | null;
  dietPlan: string | null;
};

function formatDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function usePlan(userId?: string) {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const todayStr = formatDate(new Date());
        const planDocRef = doc(db, `users/${userId}/plans`, todayStr);
        const planDoc = await getDoc(planDocRef);

        if (planDoc.exists()) {
          setPlan(planDoc.data() as Plan);
        } else {
          setPlan(null);
        }
      } catch (error) {
        console.error("Error fetching today's plan:", error);
        setPlan(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [userId]);

  return { plan, loading };
}
