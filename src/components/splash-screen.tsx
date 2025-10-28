'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // This timeout is just for the visual effect.
    // The actual routing logic is handled in the main layout based on auth state.
    const timer = setTimeout(() => {
      // Don't force a redirect here. Let the layout decide.
    }, 3500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex items-center justify-center h-screen bg-background">
      <h1 className="text-5xl md:text-8xl font-bold text-accent tracking-widest uppercase animate-netflix-intro drop-shadow-[0_0_10px_hsl(var(--accent))]">
        Level Up Fitness
      </h1>
    </main>
  );
}
