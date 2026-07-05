import React from "react";
import Link from "next/link";
import { getMentors, getBookingRequests, getForumPosts } from "@/lib/supabase/data";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Users,
  Compass,
  MessageSquare,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Briefcase,
  GraduationCap,
  ChevronRight,
  CheckCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LandingPage() {
  const mentors = await getMentors();
  const bookings = await getBookingRequests();
  const forumPosts = await getForumPosts();

  // Calculate dynamic stats
  const totalMentors = mentors.length;
  const uniqueDomains = new Set(mentors.map((m) => m.domain)).size;
  const sessionsBooked = bookings.length;
  const activeDiscussions = forumPosts.length;

  // Get featured mentors (take top 3)
  const featuredMentors = mentors.slice(0, 3);

  const stats = [
    { label: "Alumni Mentors", value: totalMentors, icon: Users, color: "text-blue-600 bg-blue-50" },
    { label: "Expert Domains", value: uniqueDomains, icon: Compass, color: "text-indigo-600 bg-indigo-50" },
    { label: "Sessions Booked", value: sessionsBooked, icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
    { label: "Discussion Topics", value: activeDiscussions, icon: MessageSquare, color: "text-amber-600 bg-amber-50" },
  ];

  const features = [
    {
      title: "1-on-1 Guidance",
      description: "Direct booking requests for audio calls, virtual meets, or in-person syncs with top industry seniors.",
      icon: Briefcase,
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Peer-to-Peer Forums",
      description: "Ask questions regarding internship, placement, research, or higher studies, and get answers from alumni.",
      icon: MessageSquare,
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Diverse Career Domains",
      description: "Whether you seek Software Engineering, Core ECE, quant finance, product design, or foreign research, find it all.",
      icon: Compass,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Verified Alumni",
      description: "Profiles synced directly with credentials verifying company role title, experience level, and graduation year.",
      icon: Sparkles,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-28">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[80px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300 mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Connecting NSUT Students &amp; Global Alumni</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-4xl mx-auto leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            Connect with Alumni Mentors, Accelerate Your Career
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Get personalized mentorship, ask placement doubts on open discussion forums, and schedule 1-on-1 sessions with alumni working at Google, Microsoft, Qualcomm, ISRO, and more.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/mentors"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 px-8 font-semibold transition-all hover:-translate-y-0.5 flex items-center gap-2"
              )}
            >
              Find a Mentor
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/forum"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/70 bg-white/10 text-white hover:border-white hover:bg-white hover:text-slate-900 rounded-xl px-8 font-semibold"
              )}
            >
              Join Discussion
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b border-slate-200 py-12 relative z-20 -mt-8 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-100 sm:p-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center p-2">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} mb-3.5`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}+</span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                <TrendingUp className="h-4 w-4" />
                <span>Top Rated Guidance</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Featured Alumni Mentors</h2>
              <p className="text-slate-500 mt-2">Connect with industry specialists for customized interview prep and counseling.</p>
            </div>
            <Link href="/mentors" className="mt-4 sm:mt-0 flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-700 hover:underline gap-1 group">
              View All Mentors
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredMentors.map((mentor) => {
              const initials = mentor.name.split(" ").map((n) => n[0]).join("").toUpperCase();
              return (
                <Card key={mentor.id} className="relative flex flex-col overflow-hidden rounded-2xl border-slate-200 bg-white hover:shadow-xl hover:border-indigo-150 transition-all duration-300 group">
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border border-slate-100 shadow-sm ring-2 ring-slate-50">
                          <AvatarFallback className="bg-indigo-50 text-indigo-600 font-bold text-base">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-bold text-slate-950 text-lg group-hover:text-indigo-600 transition-colors">
                            {mentor.name}
                          </h3>
                          <p className="text-xs text-slate-500 font-medium">
                            {mentor.role_title} at <strong className="text-slate-700 font-semibold">{mentor.company}</strong>
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-50 border-none">
                        {mentor.domain}
                      </Badge>
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-3 mb-6 leading-relaxed flex-1 italic">
                      &ldquo;{mentor.bio}&rdquo;
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {mentor.skills.slice(0, 3).map((skill, sIdx) => (
                        <Badge key={sIdx} variant="outline" className="text-slate-500 border-slate-200 text-2xs px-2 py-0.5 rounded-md font-normal">
                          {skill}
                        </Badge>
                      ))}
                      {mentor.skills.length > 3 && (
                        <Badge variant="outline" className="text-slate-400 border-slate-200 text-2xs px-2 py-0.5 rounded-md">
                          +{mentor.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-3xs text-slate-400 font-semibold uppercase tracking-wider">Experience</span>
                      <span className="text-sm font-semibold text-slate-700">{mentor.experience_years} Years</span>
                    </div>
                    <Link
                      href={`/mentors/${mentor.id}`}
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 text-xs font-semibold h-8 shadow-sm"
                      )}
                    >
                      View Profile
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything You Need for Career Growth
            </h2>
            <p className="text-slate-500 mt-4 text-lg">
              NSUT Connect provides the tools and network channels to supercharge student learning and placement readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="relative flex flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-6 transition-all hover:border-slate-200">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-md mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-slate-900 py-16 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.2),rgba(255,255,255,0))]" />
        <div className="relative z-10 mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Start Learning?</h2>
          <p className="mt-4 text-slate-300">
            Create an account in minutes to schedule guidance sessions, post questions in the Q&amp;A forum, and sync up with top industry experts.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/signup"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg px-8 font-semibold"
              )}
            >
              Create Account
            </Link>
            <Link
              href="/login"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/70 bg-white/10 text-white hover:border-white hover:bg-white hover:text-slate-900 rounded-xl px-8"
              )}
            >
              Log In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
