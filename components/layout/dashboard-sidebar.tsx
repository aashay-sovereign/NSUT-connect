"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  MessageSquare,
  ChevronRight,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const links = [
    {
      href: "/dashboard/overview",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/mentors",
      label: "Mentor Profiles",
      icon: Users,
    },
    {
      href: "/dashboard/requests",
      label: "Booking Requests",
      icon: CalendarDays,
    },
    {
      href: "/dashboard/forum",
      label: "Discussion Forum",
      icon: MessageSquare,
    },
  ];

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <aside className="hidden md:flex h-full w-64 flex-col border-r border-slate-200 bg-white p-5">
      {/* Platform Link */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Main Site</span>
        </Link>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all group ${
                isActive(link.href)
                  ? "bg-indigo-50 text-indigo-700 shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4.5 w-4.5 ${
                  isActive(link.href) ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-500"
                }`} />
                <span>{link.label}</span>
              </div>
              <ChevronRight className={`h-4 w-4 transition-transform ${
                isActive(link.href) ? "text-indigo-600 translate-x-0.5" : "text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
              }`} />
            </Link>
          );
        })}
      </nav>

      {/* Footer Role Block */}
      {user && (
        <div className="mt-auto border-t border-slate-100 pt-5 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-indigo-600" />
            <span className="text-2xs font-bold text-slate-400 uppercase tracking-wider">Access Scope</span>
          </div>
          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl">
            <span className="text-xs font-bold text-slate-800 capitalize block">{user.role} Account</span>
            <span className="text-4xs text-slate-400 block mt-0.5 leading-tight">
              {user.role === "admin" && "Full administrative write access"}
              {user.role === "mentor" && "Manage bookings and domain profiles"}
              {user.role === "student" && "Request sessions and post discussions"}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
