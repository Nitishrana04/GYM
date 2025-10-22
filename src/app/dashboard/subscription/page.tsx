
'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Gem } from "lucide-react";
import { useUser } from "@/hooks/use-user";
import { cn } from "@/lib/utils";

const plans = [
    {
        name: "Bronze",
        price: "Free",
        features: [
            "Access to basic workout quests",
            "Limited daily points",
            "Free AI chat (limited queries)",
        ],
        cta: "Your Current Plan",
        variant: 'bronze'
    },
    {
        name: "Silver",
        price: "₹499/mo",
        features: [
            "Personalized workout & diet plans",
            "Higher daily points earning limit",
            "Unlocks weekly progress insights",
            "Affordable monthly subscription",
        ],
        cta: "Upgrade to Silver",
        variant: 'silver'
    },
    {
        name: "Gold",
        price: "₹999/mo",
        features: [
            "All Silver features",
            "Point Redemption feature unlocked",
            "Advanced AI coach with unlimited chat",
            "Exclusive challenges & rewards",
        ],
        cta: "Upgrade to Gold",
        variant: 'gold'
    }
]

export default function SubscriptionPage() {
    const { profile } = useUser();

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter text-accent">Subscription Plans</h1>
                <p className="text-muted-foreground mt-2">Unlock more features and maximize your gains by upgrading your plan.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <Card 
                        key={plan.name}
                        className={cn(
                            "flex flex-col",
                            profile?.subscription === plan.variant.toLowerCase() && "border-accent ring-2 ring-accent"
                        )}
                    >
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Gem className={cn(
                                    plan.variant === 'gold' && 'text-yellow-400',
                                    plan.variant === 'silver' && 'text-slate-400',
                                    plan.variant === 'bronze' && 'text-amber-700',
                                )} />
                                {plan.name} Plan
                            </CardTitle>
                            <CardDescription className="text-2xl font-bold">{plan.price}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="space-y-3">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button 
                                className="w-full"
                                disabled={profile?.subscription === plan.variant.toLowerCase()}
                            >
                                {profile?.subscription === plan.variant.toLowerCase() ? "Your Current Plan" : plan.cta}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
