"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DOMAINS, AVAILABILITY_STATUSES } from "@/types";
import { Search, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MentorFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentSearch = searchParams.get("search") || "";
  const currentDomain = searchParams.get("domain") || "all";
  const currentAvailability = searchParams.get("availability") || "all";

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    startTransition(() => {
      router.push(`/mentors?${params.toString()}`);
    });
  };

  const clearFilters = () => {
    startTransition(() => {
      router.push("/mentors");
    });
  };

  const showClear = currentSearch !== "" || currentDomain !== "all" || currentAvailability !== "all";

  return (
    <div className="flex flex-col gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm md:flex-row md:items-center">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          aria-label="Search mentors"
          placeholder="Search by name, company, role..."
          value={currentSearch}
          onChange={(e) => updateFilters("search", e.target.value)}
          className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
        />
      </div>

      {/* Domain Filter */}
      <div className="w-full md:w-56">
        <Select
          value={currentDomain}
          onValueChange={(value) => {
            if (value !== null) updateFilters("domain", value);
          }}
        >
          <SelectTrigger aria-label="Filter by domain" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
            <SelectValue placeholder="All Domains" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all" className="cursor-pointer rounded-lg">All Domains</SelectItem>
            {DOMAINS.map((domain) => (
              <SelectItem key={domain} value={domain} className="cursor-pointer rounded-lg">
                {domain}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Availability Filter */}
      <div className="w-full md:w-48">
        <Select
          value={currentAvailability}
          onValueChange={(value) => {
            if (value !== null) updateFilters("availability", value);
          }}
        >
          <SelectTrigger aria-label="Filter by availability" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all" className="cursor-pointer rounded-lg">All Availability</SelectItem>
            {AVAILABILITY_STATUSES.map((status) => (
              <SelectItem key={status} value={status} className="cursor-pointer rounded-lg">
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      {showClear && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          disabled={isPending}
          className="h-10 gap-1.5 text-slate-500 hover:text-indigo-600 rounded-xl"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </Button>
      )}
    </div>
  );
}
