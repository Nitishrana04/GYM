
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Users, TrendingUp, Coins, MoreHorizontal } from 'lucide-react';
import { useUser } from '@/hooks/use-user.tsx';
import type { UserProfile } from '@/hooks/use-user.tsx';
import { AdminStatCard } from '@/components/admin/admin-stat-card';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { errorEmitter } from '@/lib/error-emitter';
import { FirestorePermissionError } from '@/lib/errors';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';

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
        // This query is allowed by the security rules because it filters by the gymId
        const q = query(usersRef, where('gymId', '==', user.uid));
        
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

    if (user && gym) {
      fetchMembers();
    }
  }, [user, gym]);
  
  const getRelativeTime = (timestamp?: Timestamp) => {
    if (!timestamp) return 'Never';
    const now = new Date();
    const past = timestamp.toDate();
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    const minutes = Math.floor(diffInSeconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 1) return `${days} days ago`;
    if (days === 1) return `1 day ago`;
    if (hours > 1) return `${hours} hours ago`;
    if (hours === 1) return `1 hour ago`;
    if (minutes > 1) return `${minutes} minutes ago`;
    if (minutes === 1) return `1 minute ago`;
    return 'Just now';
  };

  const totalMembers = members.length;
  const totalPoints = members.reduce((sum, member) => sum + member.points, 0);
  const averageLevel = totalMembers > 0 ? (members.reduce((sum, member) => sum + member.level, 0) / totalMembers).toFixed(1) : "0";

  return (
    <div className="space-y-8">
        <header>
            <h1 className="text-4xl font-bold tracking-tighter">Gym Dashboard</h1>
            <p className="text-muted-foreground mt-2">Oversee and manage your gym: {gym?.name || 'Loading...'}</p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AdminStatCard title="Total Members" value={isLoading ? '...' : totalMembers.toString()} icon={Users} />
            <AdminStatCard title="Average Member Level" value={isLoading ? '...' : averageLevel} icon={TrendingUp} description="Average level of all members" />
            <AdminStatCard title="Total Points in Gym" value={isLoading ? '...' : totalPoints.toLocaleString()} icon={Coins} description="Sum of all member points" />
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
                                <TableHead>Level</TableHead>
                                <TableHead className="hidden md:table-cell">Last Active</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {members.map(member => (
                                <TableRow key={member.uid}>
                                    <TableCell>
                                      <div className="font-medium">{member.username}</div>
                                      <div className="text-sm text-muted-foreground md:hidden">{member.email}</div>
                                    </TableCell>
                                    <TableCell>{member.level}</TableCell>
                                    <TableCell className="hidden md:table-cell">{getRelativeTime(member.lastCompletedQuest)}</TableCell>
                                    <TableCell className="text-right font-semibold text-yellow-400">{member.points.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">
                                      <DropdownMenu>
                                          <DropdownMenuTrigger asChild>
                                          <Button aria-haspopup="true" size="icon" variant="ghost">
                                              <MoreHorizontal className="h-4 w-4" />
                                              <span className="sr-only">Toggle menu</span>
                                          </Button>
                                          </DropdownMenuTrigger>
                                          <DropdownMenuContent align="end">
                                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                              <DropdownMenuItem asChild>
                                                  <Link href={`/admin/users/${member.uid}`}>View Progress</Link>
                                              </DropdownMenuItem>
                                              <DropdownMenuItem>Send Notification</DropdownMenuItem>
                                          </DropdownMenuContent>
                                      </DropdownMenu>
                                    </TableCell>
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
