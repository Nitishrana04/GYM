
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type SubscriptionPlan = {
    name: string;
    price: string;
    priceInr: number;
    features: string[];
    cta: string;
    variant: 'bronze' | 'silver' | 'gold';
}

interface PaymentDialogProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    plan: SubscriptionPlan | null;
    onPaymentSuccess: (plan: SubscriptionPlan) => void;
    isProcessing: boolean;
}

export function PaymentDialog({ isOpen, setIsOpen, plan, onPaymentSuccess, isProcessing }: PaymentDialogProps) {
    const { toast } = useToast();
    
    const handleSimulatedPayment = async () => {
        if (!plan) return;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // In a real app, you'd get a success response from your payment provider.
        // For now, we'll just assume it was successful.
        onPaymentSuccess(plan);
    }
    
    if (!plan) return null;

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Upgrade to {plan.name} Plan</DialogTitle>
                    <DialogDescription>
                        Complete the payment of <span className="font-bold text-foreground">₹{plan.priceInr}</span> to unlock new features.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="card-number">Card Number</Label>
                        <div className="relative">
                             <Input id="card-number" placeholder="0000 0000 0000 0000" />
                             <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2 col-span-2">
                             <Label htmlFor="expiry">Expiry Date</Label>
                             <Input id="expiry" placeholder="MM / YY" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="cvc">CVC</Label>
                             <Input id="cvc" placeholder="123" />
                        </div>
                    </div>
                     <p className="text-xs text-muted-foreground text-center pt-2">This is a simulated payment form. No real transaction will occur.</p>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isProcessing}>Cancel</Button>
                    <Button onClick={handleSimulatedPayment} disabled={isProcessing}>
                        {isProcessing ? <Loader2 className="animate-spin" /> : `Pay ₹${plan.priceInr}`}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
