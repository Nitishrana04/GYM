
import { UserProgress } from "@/components/admin/user-progress";

// Mock data - in a real app, you'd fetch this from your database
const users = [
  {
    id: '1',
    name: 'Sung Jin-Woo',
    email: 'sung.jinwoo@hunter.net',
    goal: 'Muscle Gain',
    status: 'Active' as const,
    level: 78,
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Cha Hae-In',
    email: 'cha.haein@hunter.net',
    goal: 'Increase Endurance',
    status: 'Active' as const,
    level: 92,
    lastActive: '1 day ago',
  },
];

const workouts: Record<string, any[]> = {
    '1': [
        { name: "Push-ups", sets: "Daily", reps: "100", duration: null, completed: true },
        { name: "Sit-ups", sets: "Daily", reps: "100", duration: null, completed: true },
        { name: "Squats", sets: "Daily", reps: "100", duration: null, completed: false },
        { name: "Running", sets: "Daily", reps: "10km", duration: "60 min", completed: false },
    ],
    '2': [
        { name: "Sword Training", sets: "5", reps: "20 swings", duration: null, completed: true },
        { name: "Agility Drills", sets: "10", reps: "5 min", duration: "50 min", completed: true },
        { name: "Shadow Sparring", sets: "3", reps: "10 min", duration: "30 min", completed: true },
    ],
};

const diets: Record<string, any> = {
    '1': {
        breakfast: { veg: "Oatmeal with berries", nonVeg: "Scrambled eggs with bacon" },
        lunch: { veg: "Quinoa salad with roasted vegetables", nonVeg: "Grilled chicken breast with brown rice" },
        dinner: { veg: "Lentil soup with whole wheat bread", nonVeg: "Steak with sweet potato" },
        snacks: { veg: "Apple slices with peanut butter", nonVeg: "Beef jerky" },
    },
    '2': {
        breakfast: { veg: "Greek yogurt with honey", nonVeg: "Smoked salmon on toast" },
        lunch: { veg: "Tofu stir-fry", nonVeg: "Tuna salad sandwich" },
        dinner: { veg: "Vegetable curry", nonVeg: "Roast lamb with mint sauce" },
        snacks: { veg: "Mixed nuts", nonVeg: "Hard-boiled egg" },
    },
};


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
