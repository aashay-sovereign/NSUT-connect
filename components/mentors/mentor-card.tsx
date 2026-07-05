import React from "react";
import Link from "next/link";
import { Mentor } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Briefcase, Calendar, CheckCircle2, ChevronRight, GraduationCap } from "lucide-react";

interface MentorCardProps {
  mentor: Mentor;
}

export function MentorCard({ mentor }: MentorCardProps) {
  const initials = mentor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const getAvailabilityColor = (status: Mentor["availability"]) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/50";
      case "Limited":
        return "bg-amber-50 text-amber-700 border-amber-200/50";
      case "Not Available":
        return "bg-rose-50 text-rose-700 border-rose-200/50";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <Card className="flex flex-col h-full rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-all duration-300 group overflow-hidden">
      <CardContent className="p-6 flex-1 flex flex-col">
        {/* Header Block */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5">
            <Avatar className="h-14 w-14 border border-slate-100 ring-4 ring-slate-50 shadow-inner">
              <AvatarFallback className="bg-indigo-50 text-indigo-600 font-bold text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">
                {mentor.name}
              </h3>
              <p className="text-sm font-medium text-slate-500">
                {mentor.role_title}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-600">
                <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800">{mentor.company}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 border-none font-semibold px-2.5 py-0.5 rounded-full text-xs">
            {mentor.domain}
          </Badge>
          <Badge variant="outline" className={`font-semibold border ${getAvailabilityColor(mentor.availability)} rounded-full text-2xs px-2.5 py-0.5`}>
            {mentor.availability}
          </Badge>
        </div>

        {/* Short Bio */}
        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed mb-6 flex-1">
          {mentor.bio}
        </p>

        {/* Skills Tag Cloud */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {mentor.skills.map((skill, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className="text-slate-500 border-slate-200 bg-slate-50/50 hover:bg-slate-50 text-2xs px-2.5 py-0.5 rounded-md font-medium"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>

      {/* Card Actions Footer */}
      <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-4xs text-slate-400 font-bold uppercase tracking-wider">Experience</span>
          <span className="text-sm font-bold text-slate-700">{mentor.experience_years} Years</span>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/mentors/${mentor.id}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 text-slate-700 bg-white border-slate-200 hover:bg-slate-50 font-semibold rounded-xl text-xs px-3"
            )}
          >
            Profile
          </Link>
          <Link
            href={`/mentors/${mentor.id}?book=true`}
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-9 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs px-4 shadow-sm"
            )}
          >
            Request Session
          </Link>
        </div>
      </div>
    </Card>
  );
}
