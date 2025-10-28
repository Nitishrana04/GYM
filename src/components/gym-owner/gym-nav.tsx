
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Dumbbell, LogOut } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter } from '@/components/ui/sidebar';
import { useUser } from '@/hooks/use-user.tsx';

const navItems = [
  { href: '/gym-owner/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/gym-owner/members', label: 'Members', icon: Users },
];

export function GymNav() {
  const pathname = usePathname();
  const { gym } = useUser();

  const isMembersActive = () => {
    return pathname.startsWith('/gym-owner/members') || pathname === '/gym-owner/dashboard';
  }

  return (
    <>
      <SidebarHeader className="border-b">
        <div className="flex flex-col items-start gap-2 p-2">
            <div className="flex items-center gap-2">
                <Dumbbell className="h-8 w-8 text-accent drop-shadow-[0_0_4px_hsl(var(--accent))]" />
                <span className="font-bold text-lg">Gym Owner</span>
            </div>
            <span className="text-sm text-muted-foreground px-2">{gym?.name}</span>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1 p-4">
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/gym-owner/dashboard'} tooltip={{children: 'Dashboard', side: "right"}}>
              <Link href='/gym-owner/dashboard'>
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <SidebarMenuButton asChild isActive={pathname.startsWith('/gym-owner/members')} tooltip={{children: 'Members', side: "right"}}>
              <Link href='/gym-owner/dashboard'>
                <Users />
                <span>Members</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
      </SidebarMenu>
      <SidebarFooter className="border-t p-2">
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{children: "Logout", side: "right"}}>
                    <Link href="/login">
                        <LogOut />
                        <span>Logout</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
