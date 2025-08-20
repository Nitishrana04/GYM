'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from "lucide-react";

const weightData = [
  { name: 'Week 1', weight: 85 },
  { name: 'Week 2', weight: 84.5 },
  { name: 'Week 3', weight: 84 },
  { name: 'Week 4', weight: 83 },
];

const calorieData = [
  { name: 'Mon', required: 2200, consumed: 2100 },
  { name: 'Tue', required: 2200, consumed: 2300 },
  { name: 'Wed', required: 2200, consumed: 2000 },
  { name: 'Thu', required: 2200, consumed: 2250 },
  { name: 'Fri', required: 2200, consumed: 2150 },
  { name: 'Sat', required: 2400, consumed: 2500 },
  { name: 'Sun', required: 2400, consumed: 2300 },
];

export function ProgressTracking() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp /> Progress Tracking</CardTitle>
                <CardDescription>Your performance over the last weeks.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="h-[200px]">
                    <h4 className="text-sm font-semibold mb-2 text-center">Weight Change (kg)</h4>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={weightData}>
                            <defs>
                                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                            <Area type="monotone" dataKey="weight" stroke="hsl(var(--accent))" fill="url(#colorWeight)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                 <div className="h-[200px]">
                    <h4 className="text-sm font-semibold mb-2 text-center">Calories (Consumed vs. Required)</h4>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={calorieData}>
                             <defs>
                                <linearGradient id="colorConsumed" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                            <Area type="monotone" dataKey="consumed" name="Consumed" stroke="hsl(var(--primary))" fill="url(#colorConsumed)" />
                            <Area type="monotone" dataKey="required" name="Required" stroke="hsl(var(--muted-foreground))" fill="transparent" strokeDasharray="5 5" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
