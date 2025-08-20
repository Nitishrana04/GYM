'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from "lucide-react";

// Initial state for a new user - no data
const initialWeightData: { name: string; weight: number }[] = [];

const initialCalorieData: { name: string; required: number; consumed: number }[] = [];


export function ProgressTracking() {
    // In a real app, this state would be fetched and updated from a server
    const [weightData, setWeightData] = useState(initialWeightData);
    const [calorieData, setCalorieData] = useState(initialCalorieData);

    const renderChart = (data: any[], key: string, title: string, colors: { stroke: string; fill: string; }) => {
        if (data.length === 0) {
            return (
                <div className="h-full flex flex-col items-center justify-center">
                    <h4 className="text-sm font-semibold mb-2 text-center">{title}</h4>
                    <p className="text-xs text-muted-foreground">No data yet. Start tracking!</p>
                </div>
            )
        }
        return (
            <>
                <h4 className="text-sm font-semibold mb-2 text-center">{title}</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id={colors.fill} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={colors.stroke} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={colors.stroke} stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis fontSize={12} tickLine={false} axisLine={false} domain={key === 'weight' ? ['dataMin - 2', 'dataMax + 2'] : undefined} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                        <Area type="monotone" dataKey={key} stroke={colors.stroke} fill={`url(#${colors.fill})`} />
                        {key === 'consumed' && (
                             <Area type="monotone" dataKey="required" name="Required" stroke="hsl(var(--muted-foreground))" fill="transparent" strokeDasharray="5 5" />
                        )}
                    </AreaChart>
                </ResponsiveContainer>
            </>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp /> Progress Tracking</CardTitle>
                <CardDescription>Your performance over the last weeks.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="h-[200px]">
                    {renderChart(weightData, 'weight', 'Weight Change (kg)', { stroke: 'hsl(var(--accent))', fill: 'colorWeight' })}
                </div>
                 <div className="h-[200px]">
                    {renderChart(calorieData, 'consumed', 'Calories (Consumed vs. Required)', { stroke: 'hsl(var(--primary))', fill: 'colorConsumed' })}
                </div>
            </CardContent>
        </Card>
    );
}
