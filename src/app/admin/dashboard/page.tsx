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
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// Mock data for users - we will replace this with real data later
const users = [
  {
    id: '1',
    name: 'Sung Jin-Woo',
    email: 'sung.jinwoo@hunter.net',
    goal: 'Muscle Gain',
    status: 'Active',
    level: 78,
  },
  {
    id: '2',
    name: 'Cha Hae-In',
    email: 'cha.haein@hunter.net',
    goal: 'Increase Endurance',
    status: 'Active',
    level: 92,
  },
  {
    id: '3',
    name: 'Baek Yoon-Ho',
    email: 'baek.yoonho@hunter.net',
    goal: 'Bulk Body',
    status: 'Inactive',
    level: 85,
  },
  {
    id: '4',
    name: 'Choi Jong-In',
    email: 'choi.jongin@hunter.net',
    goal: 'General Fitness',
    status: 'Active',
    level: 95,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <header>
          <h1 className="text-4xl font-bold tracking-tighter">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">Oversee users and manage the system.</p>
      </header>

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
                <TableHead className="hidden md:table-cell">Goal</TableHead>
                <TableHead className="hidden md:table-cell">Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{user.goal}</TableCell>
                   <TableCell className="hidden md:table-cell">{user.level}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={user.status === 'Active' ? 'bg-green-600/20 text-green-400 border-green-600/40' : ''}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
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
                        <DropdownMenuItem>View Progress</DropdownMenuItem>
                        <DropdownMenuItem>Edit User</DropdownMenuItem>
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
  );
}
