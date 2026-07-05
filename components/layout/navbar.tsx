"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { GraduationCap, Menu, LogOut, LayoutDashboard, ShieldAlert } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { user, logout, switchRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/mentors", label: "Find a Mentor" },
    { href: "/forum", label: "Discussion Forum" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-100">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">NSUT Connect</span>
            <span className="block text-2xs -mt-1 font-semibold tracking-wider text-indigo-600 uppercase">Mentorship</span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                isActive(link.href) ? "text-indigo-600" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard/overview"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-indigo-600 ${
                pathname.startsWith("/dashboard") ? "text-indigo-600" : "text-slate-600"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
          )}
        </nav>

        {/* User Control & CTAs */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {/* Quick Role Switcher for Demo */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="sm" className="h-9 gap-1.5 border-slate-200 text-slate-700 hover:bg-slate-50" />
                  }
                >
                  <ShieldAlert className="h-4 w-4 text-indigo-500" />
                  <span>Role: <strong className="capitalize">{user.role}</strong></span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl p-1.5">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs text-slate-500 font-medium px-2.5 py-1.5">Switch Demo Role</DropdownMenuLabel>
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

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      aria-label="Open user menu"
                      className="flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 group"
                    />
                  }
                >
                  <Avatar className="h-9 w-9 border border-indigo-100 ring-2 ring-indigo-50/50 transition-all group-hover:ring-indigo-100">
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
                    render={<Link href="/dashboard/overview" className="flex w-full items-center gap-2" />}
                    className="rounded-lg cursor-pointer px-2.5 py-2"
                  >
                    <LayoutDashboard className="h-4 w-4 text-slate-500" />
                    Dashboard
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
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "h-9 text-slate-600 hover:text-slate-900"
                )}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "h-9 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm"
                )}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Trigger */}
        <div className="flex items-center gap-3 md:hidden">
          {user && (
            <Badge variant="secondary" className="capitalize bg-indigo-50 text-indigo-700">
              {user.role}
            </Badge>
          )}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button aria-label="Open navigation menu" variant="ghost" size="icon" className="h-10 w-10 text-slate-600" />
              }
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0">
              <div className="flex h-16 items-center px-6 border-b border-slate-100">
                <span className="font-bold text-slate-900">Navigation</span>
              </div>
              <div className="flex flex-col gap-6 p-6">
                <div className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-base font-medium py-1 transition-colors hover:text-indigo-600 ${
                        isActive(link.href) ? "text-indigo-600" : "text-slate-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {user && (
                    <Link
                      href="/dashboard/overview"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-2 text-base font-medium py-1 transition-colors hover:text-indigo-600 ${
                        pathname.startsWith("/dashboard") ? "text-indigo-600" : "text-slate-600"
                      }`}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                  )}
                </div>

                <div className="h-px bg-slate-100" />

                {user ? (
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-slate-200">
                        <AvatarFallback className="bg-indigo-50 text-indigo-600 font-semibold">
                          {getInitials(user.full_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{user.full_name}</p>
                        <p className="text-xs text-slate-500 truncate max-w-[170px]">{user.email}</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-xs text-slate-400 font-semibold uppercase">Switch role (demo)</p>
                      <div className="grid grid-cols-3 gap-1">
                        <Button
                          variant={user.role === "student" ? "default" : "outline"}
                          size="xs"
                          onClick={() => { switchRole("student"); setIsOpen(false); }}
                          className="text-2xs capitalize px-1 py-1"
                        >
                          Student
                        </Button>
                        <Button
                          variant={user.role === "mentor" ? "default" : "outline"}
                          size="xs"
                          onClick={() => { switchRole("mentor"); setIsOpen(false); }}
                          className="text-2xs capitalize px-1 py-1"
                        >
                          Mentor
                        </Button>
                        <Button
                          variant={user.role === "admin" ? "default" : "outline"}
                          size="xs"
                          onClick={() => { switchRole("admin"); setIsOpen(false); }}
                          className="text-2xs capitalize px-1 py-1"
                        >
                          Admin
                        </Button>
                      </div>
                    </div>

                    <Button
                      onClick={() => { logout(); setIsOpen(false); }}
                      variant="outline"
                      className="w-full text-rose-600 border-rose-100 hover:bg-rose-50"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/signup"
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        buttonVariants(),
                        "w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                      )}
                    >
                      Sign Up
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "w-full"
                      )}
                    >
                      Log In
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
