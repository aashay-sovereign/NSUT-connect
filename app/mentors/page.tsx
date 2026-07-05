import React from "react";
import { PageProps } from "next";
import { getMentors } from "@/lib/supabase/data";
import { MentorCard } from "@/components/mentors/mentor-card";
import { MentorFilters } from "@/components/mentors/mentor-filters";
import { Compass, Users, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MentorsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const allMentors = await getMentors();
  const params = await searchParams;

  const search = params.search?.toLowerCase() || "";
  const domain = params.domain || "all";
  const availability = params.availability || "all";

  // Filter mentors
  const filteredMentors = allMentors.filter((mentor) => {
    // Search match
    const matchesSearch =
      search === "" ||
      mentor.name.toLowerCase().includes(search) ||
      mentor.company.toLowerCase().includes(search) ||
      mentor.role_title.toLowerCase().includes(search) ||
      mentor.bio.toLowerCase().includes(search) ||
      mentor.skills.some((s) => s.toLowerCase().includes(search));

    // Domain match
    const matchesDomain = domain === "all" || mentor.domain === domain;

    // Availability match
    const matchesAvailability =
      availability === "all" || mentor.availability === availability;

    return matchesSearch && matchesDomain && matchesAvailability;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            <Compass className="h-4 w-4" />
            <span>Alumni Directory</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Find Your Mentor
          </h1>
          <p className="text-slate-500 mt-1">
            Browse verified NSUT alumni mentors working in top tech, core engineering, design, and research globally.
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="mb-8">
        <MentorFilters />
      </div>

      {/* Results Count */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
          {filteredMentors.length} {filteredMentors.length === 1 ? "Mentor" : "Mentors"} found
        </span>
      </div>

      {/* Mentor Cards Grid */}
      {filteredMentors.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-2xl p-16 text-center bg-white shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 mb-4">
            <Users className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No mentors match your search</h3>
          <p className="text-sm text-slate-500 max-w-md mt-1 leading-relaxed">
            Try adjusting your search terms, changing the domain filter, or clearing the query filters to view all listing options.
          </p>
        </div>
      )}
    </div>
  );
}
