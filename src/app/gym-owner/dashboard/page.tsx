
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Users } from 'lucide-react';
import { useUser } from '@/hooks/use-user.tsx';
import type { UserProfile } from '@/hooks/use-user.tsx';
import { AdminStatCard } from '@/components/admin/admin-stat-card';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { errorEmitter } from '@/lib/error-emitter';
import { FirestorePermissionError } from '@/lib/errors';

export default function GymOwnerDashboardPage() {
  const { user, gym } = useUser();
  const [members, setMembers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      if (!user || !gym) return;

      setIsLoading(true);
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('gymId', '==', gym.id));
        
        getDocs(q).then(querySnapshot => {
            const memberList = querySnapshot.docs.map(doc => doc.data() as UserProfile);
            setMembers(memberList);
        }).catch(serverError => {
            const permissionError = new FirestorePermissionError({
              path: usersRef.path,
              operation: 'list',
            });
            errorEmitter.emit('permission-error', permissionError);
            setMembers([]);
        }).finally(() => {
            setIsLoading(false);
        });

      } catch (error) {
        console.error('Error constructing query:', error);
        setIsLoading(false);
      }
    };

    fetchMembers();
  }, [user, gym]);

  return (
    <div className="space-y-8">
        <header>
            <h1 className="text-4xl font-bold tracking-tighter">Gym Dashboard</h1>
            <p className="text-muted-foreground mt-2">Manage your gym: {gym?.name || 'Loading...'}</p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AdminStatCard title="Total Members" value={isLoading ? '...' : members.length.toString()} icon={Users} />
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Gym Members</CardTitle>
                <CardDescription>A list of all users registered under your gym.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex justify-center items-center h-48">
                        <Loader2 className="h-8 w-8 animate-spin" />
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Username</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Level</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {members.map(member => (
                                <TableRow key={member.uid}>
                                    <TableCell className="font-medium">{member.username}</TableCell>
                                    <TableCell>{member.email}</TableCell>
                                    <TableCell>{member.level}</TableCell>
                                    <TableCell className="text-right font-semibold text-yellow-400">{member.points.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                 {members.length === 0 && !isLoading && (
                    <p className="text-center text-muted-foreground py-8">No members have joined your gym yet.</p>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
