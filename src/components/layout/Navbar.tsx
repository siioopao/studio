
'use client';

import Link from 'next/link';
import { Calendar, LayoutDashboard, Search, Sparkles, UserCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Explore', href: '/explore', icon: Search },
    { name: 'My Bookings', href: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Assistant', href: '/assistant', icon: Sparkles },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
            <Calendar className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">Reserve<span className="text-accent">Hub</span></span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-full border bg-white p-1 pr-3 transition-shadow hover:shadow-md">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-primary">
              <UserCircle className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold">Alex Doe</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
