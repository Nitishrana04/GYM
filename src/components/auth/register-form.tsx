
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, collection, getDocs } from 'firebase/firestore';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Gym = {
  id: string;
  name: string;
};

const formSchema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
  role: z.enum(['user', 'gym-owner'], { required_error: 'You must select a role.' }),
  gymId: z.string().optional(),
}).refine(data => {
    if (data.role === 'user' && !data.gymId) {
        return false;
    }
    return true;
}, {
    message: "Please select a gym.",
    path: ["gymId"],
});

export function RegisterForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingGyms, setIsFetchingGyms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [gyms, setGyms] = useState<Gym[]>([]);
  

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      role: 'user',
    },
  });
  
  const role = form.watch('role');

  useEffect(() => {
    async function fetchGyms() {
        if (role === 'user') {
            setIsFetchingGyms(true);
            try {
                const gymsCollection = collection(db, 'gyms');
                const gymSnapshot = await getDocs(gymsCollection);
                const gymsList = gymSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Gym));
                setGyms(gymsList);
            } catch (error) {
                console.error("Error fetching gyms:", error);
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'Could not fetch the list of gyms.'
                });
            } finally {
                setIsFetchingGyms(false);
            }
        }
    }
    fetchGyms();
  }, [role, toast]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        username: values.username,
        email: values.email,
        level: 1,
        points: 0,
        streak: 0,
        goal: "Not Set",
        createdAt: new Date(),
        role: values.role,
        subscription: "bronze",
        gymId: values.role === 'user' ? values.gymId : null,
      });
      
      toast({
          title: "Registration Successful",
          description: "Your account has been created. Please log in.",
      });
      router.push('/login');

    } catch (error: any) {
      console.error("Registration error:", error);
      let errorMessage = "An unknown error occurred during registration.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email address is already in use.";
      } else if (error.code === 'auth/weak-password') {
        errorMessage = "The password is too weak.";
      }
      toast({
          variant: "destructive",
          title: "Registration Failed",
          description: errorMessage,
      });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Register as a...</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex items-center space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="user" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      User
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="gym-owner" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Gym Owner
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="e.g. SungJinWoo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="hunter@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <div className="relative">
                <FormControl>
                  <Input 
                    type={showPassword ? 'text' : 'password'}
                    placeholder="********" 
                    {...field} 
                  />
                </FormControl>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {role === 'user' && (
            <FormField
                control={form.control}
                name="gymId"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Select Your Gym</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isFetchingGyms}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder={isFetchingGyms ? "Loading gyms..." : "Select a gym"} />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {gyms.map(gym => (
                                    <SelectItem key={gym.id} value={gym.id}>{gym.name}</SelectItem>
                                ))}
                                {!isFetchingGyms && gyms.length === 0 && <p className="p-2 text-sm text-muted-foreground">No gyms available.</p>}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}
            />
        )}
        
        <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
          {isLoading ? <Loader2 className="animate-spin" /> : 'Register'}
        </Button>
      </form>
    </Form>
  );
}
