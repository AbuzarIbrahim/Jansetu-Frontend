'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Train,
  Calendar,
  AlertTriangle,
  Settings,
  RotateCcw,
  FileText,
  Users,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { icon: Train, label: 'Fleet', href: '/dashboard' },
  { icon: Calendar, label: 'Plans', href: '/dashboard/plans' },
  { icon: AlertTriangle, label: 'Constraints', href: '/dashboard/constraints' },
  { icon: Settings, label: 'Simulator', href: '/dashboard/simulator' },
  { icon: RotateCcw, label: 'Overrides', href: '/dashboard/overrides' },
  { icon: FileText, label: 'Logs', href: '/dashboard/logs' },
  { icon: Users, label: 'Attendance', href: '/dashboard/attendance' }
];

interface SidebarProps {
  isCollapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

export function Sidebar({ isCollapsed, onCollapsedChange }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-full bg-card border-r border-border z-30 flex flex-col transition-all duration-200",
        "compact-sidebar",
        isCollapsed && "collapsed"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border min-h-[3rem]">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <Train className="h-4 w-4 text-blue-600" />
            <span className="font-semibold text-xs">Kochi Metro</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onCollapsedChange(!isCollapsed)}
          className="h-6 w-6 p-0 ml-auto"
        >
          {isCollapsed ? (
            <Menu className="h-3 w-3" />
          ) : (
            <X className="h-3 w-3" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2">
        <ul className="space-y-0.5">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || 
              (pathname.startsWith(item.href + '/') && item.href !== '/dashboard');

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center transition-colors compact-sidebar-item',
                    isActive 
                      ? 'active' 
                      : 'text-muted-foreground',
                    isCollapsed && 'justify-center px-0'
                  )}
                >
                  <Icon className="h-3.5 w-3.5 flex-shrink-0" />
                  {!isCollapsed && (
                    <span className="ml-2 truncate">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}