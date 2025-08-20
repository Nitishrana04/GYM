
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Users, UserCheck, UserX, Send, LogOut, Loader2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AdminStatCard } from '@/components/admin/admin-stat-card';
import { GeneratePlanDialog } from '@/components/admin/generate-plan-dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { db } from '@/lib/firebase';
import { collection, getDocs, Timestamp } from 'firebase/firestore';

type User = {
  uid: string;
  username: string;
  email: string;
  goal: string;
  level: number;
  lastCompletedQuest?: Timestamp;
  role: 'user' | 'admin';
};


export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotifyDialogOpen, setIsNotifyDialogOpen] = useState(false);
  const [isGeneratePlanDialogOpen, setIsGeneratePlanDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [notificationMessage, setNotificationMessage] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const usersCollection = collection(db, 'users');
        const usersSnapshot = await getDocs(usersCollection);
        const usersList = usersSnapshot.docs
          .map(doc => ({ uid: doc.id, ...doc.data() } as User))
          .filter(user => user.role !== 'admin'); // Don't show admin in user list
        setUsers(usersList);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to fetch user data.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [toast]);
  
  const handleOpenDialog = (user: User, dialog: 'notify' | 'generate') => {
    setSelectedUser(user);
    if (dialog === 'notify') {
        setIsNotifyDialogOpen(true);
    } else {
        setIsGeneratePlanDialogOpen(true);
    }
  }

  const onSendNotification = () => {
    if (!notificationMessage.trim()) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Notification message cannot be empty.",
        });
        return;
    }
    // TODO: Implement actual notification sending logic
    console.log(`Sending notification to ${selectedUser?.username}: "${notificationMessage}"`);
    toast({
        title: "Notification Sent",
        description: `Message successfully sent to ${selectedUser?.username}.`,
    });
    setNotificationMessage('');
    setIsNotifyDialogOpen(false);
    setSelectedUser(null);
  }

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

  // For now, we will consider all users active until we define inactivity rules
  const totalUsers = users.length;
  const activeUsers = users.length; 
  const inactiveUsers = 0;

  return (
    <>
      <div className="container mx-auto px-4 py-8 space-y-8">
        <header className="flex justify-between items-center">
            <div>
                <h1 className="text-4xl font-bold tracking-tighter">Admin Dashboard</h1>
                <p className="text-muted-foreground mt-2">Oversee users and manage the system.</p>
            </div>
            <Button asChild variant="outline">
                <Link href="/login">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Link>
            </Button>
        </header>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AdminStatCard title="Total Users" value={totalUsers.toString()} icon={Users} />
          <AdminStatCard title="Active Users" value={activeUsers.toString()} icon={UserCheck} description={`${totalUsers > 0 ? Math.round((activeUsers/totalUsers) * 100) : 0}% of all users`} />
          <AdminStatCard title="Inactive Users" value={inactiveUsers.toString()} icon={UserX} description={`${totalUsers > 0 ? Math.round((inactiveUsers/totalUsers) * 100) : 0}% of all users`} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>
              View and manage all registered users in the system.
            </CardDescription>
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
                  <TableHead>User</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden lg:table-cell">Goal</TableHead>
                  <TableHead className="hidden md:table-cell">Last Active</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.uid}>
                    <TableCell>
                      <div className="font-medium">{user.username} (Lvl. {user.level})</div>
                      <div className="text-sm text-muted-foreground md:hidden">{user.email}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {/* We'll assume 'active' for now */}
                      <Badge variant={'default'} className={'bg-green-600/20 text-green-400 border-green-600/40'}>
                        Active
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{user.goal}</TableCell>
                     <TableCell className="hidden md:table-cell">{getRelativeTime(user.lastCompletedQuest)}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleOpenDialog(user, 'generate')}>Generate Plan</DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/users/${user.uid}`}>View Progress</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleOpenDialog(user, 'notify')}>Send Notification</DropdownMenuItem>
                           <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">Suspend User</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={isNotifyDialogOpen} onOpenChange={setIsNotifyDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
            <DialogTitle>Send Notification to {selectedUser?.username}</DialogTitle>
            <DialogDescription>
                Compose your message below. The user will receive it as a system alert.
            </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="message" className="text-right">
                        Message
                    </Label>
                    <Textarea
                        id="message"
                        value={notificationMessage}
                        onChange={(e) => setNotificationMessage(e.target.value)}
                        className="col-span-3"
                        placeholder="Type your notification here."
                    />
                </div>
            </div>
            <DialogFooter>
            <Button variant="outline" onClick={() => setIsNotifyDialogOpen(false)}>Cancel</Button>
            <Button onClick={onSendNotification}>
                <Send className="mr-2 h-4 w-4"/>
                Send Notification
            </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <GeneratePlanDialog
        isOpen={isGeneratePlanDialogOpen}
        setIsOpen={setIsGeneratePlanDialogOpen}
        user={selectedUser}
       />
    </>
  );
}
