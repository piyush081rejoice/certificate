'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Heart,
  FileText,
  Search,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  Menu,
  ShieldCheck,
} from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

const navItems = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    href: '/admin-dashboard',
    badge: null,
  },
  {
    id: 'birth',
    icon: Heart,
    label: 'Birth Certificates',
    href: '/birth-certificate-form',
    badge: '12',
  },
  {
    id: 'death',
    icon: FileText,
    label: 'Death Certificates',
    href: '/death-certificate-form',
    badge: '7',
  },
  { id: 'search', icon: Search, label: 'Search Records', href: '/admin-dashboard', badge: null },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/admin-dashboard', badge: null },
  { id: 'settings', icon: Settings, label: 'Settings', href: '/admin-dashboard', badge: null },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white border-r border-border z-40 flex flex-col transition-all duration-300 ease-in-out
          ${collapsed ? 'w-16' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-2.5 p-4 border-b border-border h-16 ${collapsed ? 'justify-center' : ''}`}
        >
          <AppLogo size={32} />
          {!collapsed && (
            <div className="overflow-hidden">
              <div className="font-800 text-primary text-sm leading-tight whitespace-nowrap">
                BNPCitizen
              </div>
              <div className="text-xs text-muted-foreground font-500 whitespace-nowrap">
                Admin Panel
              </div>
            </div>
          )}
        </div>

        {/* Admin badge */}
        {!collapsed && (
          <div className="mx-3 mt-3 px-3 py-2 bg-secondary rounded-lg flex items-center gap-2">
            <ShieldCheck size={14} className="text-primary flex-shrink-0" />
            <div className="overflow-hidden">
              <div className="text-xs font-700 text-primary truncate">Rajesh Patel</div>
              <div className="text-xs text-muted-foreground truncate">Senior Registrar</div>
            </div>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 py-4 px-2 flex flex-col gap-0.5 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => {
            const isActive = pathname === item.href && item.id === 'dashboard';
            return (
              <Link
                key={`admin-nav-${item.id}`}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 group relative
                  ${
                    isActive
                      ? 'bg-secondary text-primary font-700'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground font-500'
                  }
                  ${collapsed ? 'justify-center' : ''}
                `}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={18} className="flex-shrink-0" />
                {!collapsed && <span className="text-sm flex-1">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className="text-xs bg-primary text-white rounded-full px-1.5 py-0.5 font-700 leading-none">
                    {item.badge}
                  </span>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-2 border-t border-border">
          <button
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-red-50 hover:text-danger transition-all duration-150 text-sm font-500 ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && 'Logout'}
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white border border-border rounded-full flex items-center justify-center shadow-card hover:shadow-card-hover transition-shadow z-50 hidden md:flex"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${collapsed ? 'md:ml-16' : 'md:ml-64'}`}
      >
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 md:px-6 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base font-700 text-foreground">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Bardoli Nagarpalika — Certificate Management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-700">
              RP
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
