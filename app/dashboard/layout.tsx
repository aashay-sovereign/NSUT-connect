"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Menu,
  LogOut,
  LayoutDashboard,
  ShieldAlert,
  ArrowUpRight,
  User,
  Users,
  CalendarDays,
  MessageSquare,
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout, switchRole } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const getPageTitle = () => {
    if (pathname.includes("/overview")) return "Overview";
    if (pathname.includes("/mentors")) return "Mentor Directory Management";
    if (pathname.includes("/requests")) return "Session Booking Requests";
    if (pathname.includes("/forum")) return "Forum Content Administration";
    return "Dashboard";
  };

  const mobileLinks = [
    { href: "/dashboard/overview", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/mentors", label: "Mentor Profiles", icon: Users },
    { href: "/dashboard/requests", label: "Booking Requests", icon: CalendarDays },
    { href: "/dashboard/forum", label: "Forum Moderation", icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar - Desktop */}
      <DashboardSidebar />

      {/* Main Container */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8 shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile Sheet Trigger */}
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger
                render={
                  <Button aria-label="Open dashboard navigation" variant="ghost" size="icon" className="h-9 w-9 text-slate-500 md:hidden" />
                }
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0">
                <div className="flex h-16 items-center px-6 border-b border-slate-100">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-900">NSUT Connect</span>
                  </Link>
                </div>
                <div className="flex flex-col gap-6 p-6">
                  <nav className="flex flex-col gap-2">
                    {mobileLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                            pathname === link.href
                              ? "bg-indigo-50 text-indigo-700"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                          <span>{link.label}</span>
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="h-px bg-slate-100" />

                  <Link
                    href="/"
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 py-1"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    <span>Back to Main Website</span>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>

            {/* Breadcrumb text */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-400">Dashboard</span>
              <span className="text-sm text-slate-300">/</span>
              <h2 className="text-sm font-bold text-slate-800 tracking-tight sm:text-base">
                {getPageTitle()}
              </h2>
            </div>
          </div>

          {/* Right Action blocks */}
          <div className="flex items-center gap-3.5">
            {/* Quick switcher dropdown */}
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" className="h-9 gap-1.5 border-slate-200 text-slate-700 hover:bg-slate-50" />
                  }
                >
                  <ShieldAlert className="h-4 w-4 text-indigo-500" />
                  <span className="hidden sm:inline">Role: <strong className="capitalize">{user.role}</strong></span>
                  <span className="capitalize sm:hidden">{user.role}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl p-1.5">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs text-slate-500 font-medium px-2.5 py-1.5">Demo Mode Access</DropdownMenuLabel>
                    <DropdownMenuSeparator className="my-1 bg-slate-100" />
                    <DropdownMenuItem onClick={() => switchRole("student")} className="rounded-lg text-sm px-2.5 py-2 cursor-pointer">
                      Student Mode
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => switchRole("mentor")} className="rounded-lg text-sm px-2.5 py-2 cursor-pointer">
                      Alumni Mentor Mode
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => switchRole("admin")} className="rounded-lg text-sm px-2.5 py-2 cursor-pointer">
                      Admin Mode
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Profile Dropdown */}
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      aria-label="Open user menu"
                      className="flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    />
                  }
                >
                  <Avatar className="h-9 w-9 border border-indigo-50 shadow-sm ring-2 ring-indigo-50/50">
                    <AvatarFallback className="bg-indigo-50 text-indigo-600 font-semibold text-sm">
                      {getInitials(user.full_name)}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
                  <div className="px-2.5 py-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">{user.full_name}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    <Badge variant="secondary" className="mt-1.5 capitalize bg-indigo-50 text-indigo-700 hover:bg-indigo-50">
                      {user.role}
                    </Badge>
                  </div>
                  <DropdownMenuSeparator className="my-1 bg-slate-100" />
                  <DropdownMenuItem
                    render={<Link href="/" className="flex w-full items-center gap-2" />}
                    className="rounded-lg cursor-pointer px-2.5 py-2"
                  >
                    <User className="h-4 w-4 text-slate-500" />
                    View Main Site
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="my-1 bg-slate-100" />
                  <DropdownMenuItem
                    onClick={logout}
                    className="rounded-lg cursor-pointer px-2.5 py-2 text-rose-600 focus:text-rose-600 focus:bg-rose-50"
                  >
                    <div className="flex w-full items-center gap-2">
                      <LogOut className="h-4 w-4" />
                      Log out
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </header>

        {/* Scrollable Content Pane */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50/50">
          {children}
        </main>
      </div>
    </div>
  );
}
