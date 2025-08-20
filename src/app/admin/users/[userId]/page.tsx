import { UserProgress } from "@/components/admin/user-progress";
import { users, workouts, diets } from "@/components/admin/mock-data";

export default function UserProgressPage({ params }: { params: { userId: string } }) {
  const user = users.find(u => u.id === params.userId);
  const workout = workouts[params.userId];
  const diet = diets[params.userId];

  if (!user || !workout || !diet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">User not found</h1>
        <p>Could not find the requested user data.</p>
      </div>
    );
  }

  return <UserProgress user={user} workout={workout} diet={diet} />;
}
