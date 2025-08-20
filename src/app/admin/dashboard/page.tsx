
'use client';

import { useState } from 'react';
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
import { MoreHorizontal, Users, UserCheck, UserX, Send, LogOut } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

type User = {
  id: string;
  name: string;
  email: string;
  goal: string;
  status: 'Active' | 'Inactive';
  level: number;
  lastActive: string;
};

// Mock data for users - we will replace this with real data later
const users: User[] = [
  {
    id: '1',
    name: 'Sung Jin-Woo',
    email: 'sung.jinwoo@hunter.net',
    goal: 'Muscle Gain',
    status: 'Active',
    level: 78,
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Cha Hae-In',
    email: 'cha.haein@hunter.net',
    goal: 'Increase Endurance',
    status: 'Active',
    level: 92,
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Baek Yoon-Ho',
    email: 'baek.yoonho@hunter.net',
    goal: 'Bulk Body',
    status: 'Inactive',
    level: 85,
    lastActive: '1 week ago',
  },
  {
    id: '4',
    name: 'Choi Jong-In',
    email: 'choi.jongin@hunter.net',
    goal: 'General Fitness',
    status: 'Active',
    level: 95,
    lastActive: '5 hours ago',
  },
  {
    id: '5',
    name: 'Go Gun-Hee',
    email: 'go.gunhee@hunter.net',
    goal: 'Maintain Health',
    status: 'Active',
    level: 100,
    lastActive: '3 days ago',
  },
];

const totalUsers = users.length;
const activeUsers = users.filter(u => u.status === 'Active').length;
const inactiveUsers = totalUsers - activeUsers;

export default function AdminDashboardPage() {
  const [isNotifyDialogOpen, setIsNotifyDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [notificationMessage, setNotificationMessage] = useState('');
  const { toast } = useToast();

  const handleSendNotification = (user: User) => {
    setSelectedUser(user);
    setIsNotifyDialogOpen(true);
  };

  const onSend = () => {
    if (!notificationMessage.trim()) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Notification message cannot be empty.",
        });
        return;
    }
    console.log(`Sending notification to ${selectedUser?.name}: "${notificationMessage}"`);
    toast({
        title: "Notification Sent",
        description: `Message successfully sent to ${selectedUser?.name}.`,
    });
    setNotificationMessage('');
    setIsNotifyDialogOpen(false);
    setSelectedUser(null);
  }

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
          <AdminStatCard title="Active Users" value={activeUsers.toString()} icon={UserCheck} description={`${Math.round((activeUsers/totalUsers) * 100)}% of all users`} />
          <AdminStatCard title="Inactive Users" value={inactiveUsers.toString()} icon={UserX} description={`${Math.round((inactiveUsers/totalUsers) * 100)}% of all users`} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>
              View and manage all registered users in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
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
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="font-medium">{user.name} (Lvl. {user.level})</div>
                      <div className="text-sm text-muted-foreground md:hidden">{user.email}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={user.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/40' : ''}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{user.goal}</TableCell>
                     <TableCell className="hidden md:table-cell">{user.lastActive}</TableCell>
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
                          <DropdownMenuItem>Generate Plan</DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/users/${user.id}`}>View Progress</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>Edit User</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleSendNotification(user)}>Send Notification</DropdownMenuItem>
                           <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">Suspend User</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <Dialog open={isNotifyDialogOpen} onOpenChange={setIsNotifyDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
            <DialogTitle>Send Notification to {selectedUser?.name}</DialogTitle>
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
            <Button onClick={onSend}>
                <Send className="mr-2 h-4 w-4"/>
                Send Notification
            </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
