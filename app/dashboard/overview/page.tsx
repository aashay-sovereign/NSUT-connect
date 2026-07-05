import React from "react";
import Link from "next/link";
import { getMentors, getBookingRequests, getForumPosts } from "@/lib/supabase/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Users,
  CalendarDays,
  Clock,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Mail,
  User,
  GraduationCap,
} from "lucide-react";
import { format } from "date-fns";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const mentors = await getMentors();
  const bookings = await getBookingRequests();
  const posts = await getForumPosts();

  const totalMentors = mentors.length;
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === "Pending").length;
  const totalPosts = posts.length;

  const recentBookings = bookings.slice(0, 5);
  const recentPosts = posts.slice(0, 4);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-none font-semibold">Pending</Badge>;
      case "Accepted":
        return <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-none font-semibold">Accepted</Badge>;
      case "Completed":
        return <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-none font-semibold">Completed</Badge>;
      case "Rejected":
        return <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-none font-semibold">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getFormattedDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMM dd, yyyy");
    } catch (e) {
      return dateStr;
    }
  };

  const statCards = [
    {
      title: "Total Mentors",
      value: totalMentors,
      description: "Registered alumni advisors",
      icon: Users,
      color: "text-blue-600 bg-blue-50",
    },
    {
      title: "Booking Requests",
      value: totalBookings,
      description: "Mentorship sessions filed",
      icon: CalendarDays,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      title: "Pending Approvals",
      value: pendingBookings,
      description: "Requests needing response",
      icon: Clock,
      color: "text-amber-600 bg-amber-50",
    },
    {
      title: "Forum Discussions",
      value: totalPosts,
      description: "Active community topics",
      icon: MessageSquare,
      color: "text-purple-600 bg-purple-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card key={idx} className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{card.title}</p>
                    <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{card.value}</h3>
                  </div>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-2xs text-slate-500 font-medium mt-3.5 border-t border-slate-50 pt-2.5">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Bookings Table */}
        <Card className="rounded-2xl border-slate-200 bg-white shadow-sm lg:col-span-2 overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 py-5">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">Recent Booking Requests</CardTitle>
              <CardDescription className="text-2xs">Overview of the last 5 scheduled sessions.</CardDescription>
            </div>
            <Link
              href="/dashboard/requests"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "h-8 text-xs font-bold text-indigo-600 hover:text-indigo-700 gap-1 rounded-lg"
              )}
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="border-b border-slate-100">
                    <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Student</TableHead>
                    <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Mentor</TableHead>
                    <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Date</TableHead>
                    <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentBookings.length > 0 ? (
                    recentBookings.map((b) => (
                      <TableRow key={b.id} className="border-b border-slate-100 hover:bg-slate-55/20 transition-colors">
                        <TableCell className="font-semibold text-slate-900 text-xs px-6 py-3.5">
                          <div>
                            <p>{b.student_name}</p>
                            <p className="text-4xs text-slate-400 font-medium">{b.student_email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-600 text-xs px-6 py-3.5 font-medium">
                          {b.mentor?.name || "Alumni Mentor"}
                        </TableCell>
                        <TableCell className="text-slate-600 text-xs px-6 py-3.5 font-medium">
                          {getFormattedDate(b.preferred_date)}
                        </TableCell>
                        <TableCell className="px-6 py-3.5">{getStatusBadge(b.status)}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="h-32 text-center text-slate-400 text-sm">
                        No booking requests found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Forum Activity */}
        <Card className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 py-5">
            <div>
              <CardTitle className="text-base font-bold text-slate-900">Forum Activity</CardTitle>
              <CardDescription className="text-2xs">Latest questions posted on discussion boards.</CardDescription>
            </div>
            <Link
              href="/dashboard/forum"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "h-8 text-xs font-bold text-indigo-600 hover:text-indigo-700 gap-1 rounded-lg"
              )}
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent className="p-6 flex-1">
            <div className="space-y-4">
              {recentPosts.length > 0 ? (
                recentPosts.map((post) => (
                  <div key={post.id} className="flex gap-3 group pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 mt-0.5">
                      <MessageSquare className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <Link href={`/forum/${post.id}`} className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 block">
                        {post.title}
                      </Link>
                      <div className="flex items-center gap-2 text-4xs font-semibold text-slate-400">
                        <span className="capitalize">{post.category}</span>
                        <span>•</span>
                        <span>{getFormattedDate(post.created_at)}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-400">
                  <p className="text-xs">No discussion posts found.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
