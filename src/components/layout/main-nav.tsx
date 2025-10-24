'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  FolderKanban,
  Rss,
  Presentation,
  User,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/firebase';


export default function MainNav() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();

  const menuItems = [
    { href: '/', label: 'Signal Feed', icon: Rss, tooltip: 'Feed' },
    { href: '/projects', label: 'Project Hubs', icon: FolderKanban, tooltip: 'Projects' },
    { href: '/workshops', label: 'Workshops', icon: Presentation, tooltip: 'Workshops' },
    { href: user ? `/${user.uid}` : '/login', label: 'My Profile', icon: User, tooltip: 'Profile', requiresAuth: true },
    { href: '/settings', label: 'Settings', icon: Settings, tooltip: 'Settings', requiresAuth: true },
  ];

  return (
    <SidebarMenu>
      {menuItems.map((item) => {
        if (item.requiresAuth && isUserLoading) return null;
        if (item.requiresAuth && !user) return null;
        
        return (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={{ children: item.tooltip }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
