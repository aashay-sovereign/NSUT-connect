import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMentorById } from "@/lib/supabase/data";
import { MentorDetailsClient } from "@/components/mentors/mentor-details-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ChevronLeft,
  Briefcase,
  GraduationCap,
  Mail,
  Calendar,
  Building,
  CheckCircle,
  HelpCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

interface MentorDetailPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function MentorDetailPage({ params, searchParams }: MentorDetailPageProps) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const openBooking = resolvedSearchParams.book === "true";

  const mentor = await getMentorById(id);
  if (!mentor) {
    notFound();
  }

  const initials = mentor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const areasOfHelp = [
    "Career growth options & role requirements",
    "Technical preparation (DSA, System Design, VLSI details)",
    "Resume review & mock interview feedback",
    "Guidance for college projects & research publications",
    "Navigating university transitions or internships",
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link
        href="/mentors"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600 mb-6 transition-colors group"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        <span>Back to Alumni Directory</span>
      </Link>

      {/* Main Profile Info Card */}
      <Card className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden mb-8">
        <CardContent className="p-6 sm:p-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6 mb-6">
            <Avatar className="h-20 w-20 border border-slate-100 ring-4 ring-slate-50 shadow-inner">
              <AvatarFallback className="bg-indigo-50 text-indigo-600 font-extrabold text-2xl">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {mentor.name}
                </h1>
                <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 font-bold border-none text-xs rounded-full">
                  {mentor.domain}
                </Badge>
              </div>

              <p className="text-slate-500 font-semibold text-base">{mentor.role_title}</p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 text-sm font-medium pt-1">
                <div className="flex items-center gap-1.5">
                  <Building className="h-4 w-4 text-slate-400" />
                  <span>{mentor.company}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-slate-400" />
                  <span>{mentor.experience_years} Years Experience</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 my-6" />

          {/* Bio Section */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">About Me</h2>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {mentor.bio}
            </p>
          </div>

          {/* Skills Section */}
          <div className="space-y-3 mt-6">
            <h2 className="text-base font-bold text-slate-900">Expertise & Skills</h2>
            <div className="flex flex-wrap gap-2">
              {mentor.skills.map((skill, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="text-slate-600 border-slate-200 bg-slate-50 text-xs px-3 py-1 rounded-md font-medium"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Help Areas */}
          <div className="space-y-3 mt-6">
            <h2 className="text-base font-bold text-slate-900">Areas I Can Help With</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
              {areasOfHelp.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-slate-600 leading-tight">
                  <CheckCircle className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Booking Trigger wrapper */}
          <div className="mt-8">
            <MentorDetailsClient mentor={mentor} initialOpen={openBooking} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
