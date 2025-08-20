
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/use-user";
import { Coins, Gift, Loader2, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const rewards = [
    {
        id: 'discount-10',
        title: '10% Off Merchandise',
        description: 'Get a 10% discount coupon for our official store.',
        cost: 5000,
        image: 'https://placehold.co/600x400.png',
        imageHint: 't-shirt merchandise'
    },
    {
        id: 'free-shake',
        title: 'Free Protein Shake',
        description: 'Redeem for a free protein shake at our partner gyms.',
        cost: 7500,
        image: 'https://placehold.co/600x400.png',
        imageHint: 'protein shake'
    },
    {
        id: 'premium-month',
        title: '1 Month Premium',
        description: 'Unlock premium app features for one month.',
        cost: 15000,
        image: 'https://placehold.co/600x400.png',
        imageHint: 'gold medal'
    },
     {
        id: 'consultation',
        title: 'Personal Trainer Session',
        description: 'A 30-minute consultation with a certified personal trainer.',
        cost: 25000,
        image: 'https://placehold.co/600x400.png',
        imageHint: 'personal trainer'
    }
];

const MINIMUM_REDEEM_POINTS = 5000;

export default function RedeemPage() {
    const { profile, loading } = useUser();
    const { toast } = useToast();
    const [isRedeeming, setIsRedeeming] = useState<string | null>(null);

    const canRedeem = (profile?.points ?? 0) >= MINIMUM_REDEEM_POINTS;

    const handleRedeem = (cost: number, title: string, rewardId: string) => {
        if (!profile) return;
        setIsRedeeming(rewardId);

        // Simulate API call
        setTimeout(() => {
            if (profile.points < cost) {
                toast({
                    variant: 'destructive',
                    title: 'Not enough points!',
                    description: `You need ${cost - profile.points} more points to redeem ${title}.`
                });
            } else {
                 // In a real app, you would have a Firebase function handle the transaction securely.
                toast({
                    title: 'Success!',
                    description: `You have successfully redeemed "${title}".`
                });
                // TODO: Deduct points from user profile
            }
            setIsRedeeming(null);
        }, 1000);

    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    return (
        <div className="space-y-8">
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tighter text-accent">Redeem Points</h1>
                    <p className="text-muted-foreground mt-2">Spend your points on exclusive rewards.</p>
                </div>
                 <div className="flex items-center gap-2 p-3 bg-card border rounded-lg text-lg">
                    <Coins className="h-6 w-6 text-yellow-400" />
                    <span className="font-bold">{profile?.points?.toLocaleString() || 0}</span>
                    <span className="text-sm text-muted-foreground">Points Balance</span>
                </div>
            </header>

            <Alert>
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Hunter's Guild Rules for Redemption</AlertTitle>
                <AlertDescription className="text-xs space-y-1 mt-2">
                    <li>A maximum of <strong className="text-foreground">50 points</strong> can be earned per day.</li>
                    <li>You must have at least <strong className="text-foreground">{MINIMUM_REDEEM_POINTS.toLocaleString()} points</strong> to start redeeming rewards.</li>
                    <li className="text-muted-foreground/80">In the future, points may expire after 6 months and partial redemptions may be allowed.</li>
                </AlertDescription>
            </Alert>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {rewards.map(reward => (
                    <Card key={reward.id} className="flex flex-col">
                        <CardHeader>
                             <div className="aspect-video rounded-md overflow-hidden mb-4 border">
                                <Image 
                                    src={reward.image} 
                                    alt={reward.title}
                                    width={600}
                                    height={400}
                                    className="object-cover w-full h-full"
                                    data-ai-hint={reward.imageHint}
                                />
                            </div>
                            <CardTitle>{reward.title}</CardTitle>
                            <CardDescription>{reward.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col justify-end">
                            <Button 
                                className="w-full mt-auto" 
                                onClick={() => handleRedeem(reward.cost, reward.title, reward.id)}
                                disabled={isRedeeming === reward.id || !canRedeem || (profile?.points ?? 0) < reward.cost}
                                title={!canRedeem ? `You need at least ${MINIMUM_REDEEM_POINTS.toLocaleString()} points to redeem.` : ''}
                            >
                                {isRedeeming === reward.id ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        <Coins className="mr-2 h-4 w-4" />
                                        {reward.cost.toLocaleString()} Points
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
