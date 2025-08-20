// This file contains mock data for the admin dashboard.
// In a real application, this data would be fetched from a database.

export const users = [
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
  {
    id: '3',
    name: 'Baek Yoon-Ho',
    email: 'baek.yoonho@hunter.net',
    goal: 'Bulk Body',
    status: 'Inactive' as const,
    level: 85,
    lastActive: '1 week ago',
  },
    {
    id: '4',
    name: 'Choi Jong-In',
    email: 'choi.jongin@hunter.net',
    goal: 'General Fitness',
    status: 'Active' as const,
    level: 95,
    lastActive: '5 hours ago',
  },
  {
    id: '5',
    name: 'Go Gun-Hee',
    email: 'go.gunhee@hunter.net',
    goal: 'Maintain Health',
    status: 'Active' as const,
    level: 100,
    lastActive: '3 days ago',
  },
];

export const workouts: Record<string, any[]> = {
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
    '3': [
        { name: "Beast Transformation", sets: "1", reps: "30 min", duration: "30 min", completed: false },
        { name: "Heavy Lifting", sets: "5", reps: "5", duration: null, completed: true },
        { name: "Claw Sharpening", sets: "10", reps: "10 min", duration: null, completed: false },
    ],
    '4': [
        { name: "Magic Amplification", sets: "3", reps: "15 min", duration: "45 min", completed: true },
        { name: "Flame Spears", sets: "10", reps: "20", duration: null, completed: true },
        { name: "Mana Breathing", sets: "1", reps: "60 min", duration: "60 min", completed: true },
    ],
    '5': [
        { name: "Light Jog", sets: "1", reps: "3km", duration: "25 min", completed: true },
        { name: "Stretching", sets: "1", reps: "15 min", duration: "15 min", completed: false },
        { name: "Meditation", sets: "1", reps: "30 min", duration: "30 min", completed: false },
    ],
};

export const diets: Record<string, any> = {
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
    '3': {
        breakfast: { veg: "Protein smoothie with spinach", nonVeg: "Sausage and egg muffin" },
        lunch: { veg: "Black bean burgers", nonVeg: "Double cheeseburger" },
        dinner: { veg: "Seitan steak", nonVeg: "BBQ ribs" },
        snacks: { veg: "Cottage cheese", nonVeg: "Pork rinds" },
    },
    '4': {
        breakfast: { veg: "Avocado toast", nonVeg: "Omelette with cheese" },
        lunch: { veg: "Mushroom risotto", nonVeg: "Chicken and mushroom pie" },
        dinner: { veg: "Spinach and ricotta cannelloni", nonVeg: "Spaghetti bolognese" },
        snacks: { veg: "Dark chocolate", nonVeg: "Glass of milk" },
    },
    '5': {
        breakfast: { veg: "Fruit salad", nonVeg: "Boiled egg" },
        lunch: { veg: "Tomato soup and a roll", nonVeg: "Chicken noodle soup" },
        dinner: { veg: "Vegetable lasagna", nonVeg: "Poached fish with vegetables" },
        snacks: { veg: "Yogurt", nonVeg: "Crackers and cheese" },
    },
};
