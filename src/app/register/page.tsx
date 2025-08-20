import { RegisterForm } from '@/components/auth/register-form';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function RegisterPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md bg-card border-accent/20 shadow-lg shadow-accent/10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-accent tracking-wider">Create Account</CardTitle>
          <CardDescription>Join the ranks of elite Hunters</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-accent hover:underline">
              Login here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
