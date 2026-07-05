"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES } from "@/types";
import { Search } from "lucide-react";

export function ForumFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentSearch = searchParams.get("search") || "";
  const currentCategory = searchParams.get("category") || "all";

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    startTransition(() => {
      router.push(`/forum?${params.toString()}`);
    });
  };

  return (
    <div className="space-y-6" aria-busy={isPending}>
      {/* Category Tabs list */}
      <div className="w-full overflow-x-auto pb-1 scrollbar-thin">
        <Tabs
          value={currentCategory}
          onValueChange={(val) => updateFilters("category", val)}
          className="w-full"
        >
          <TabsList className="bg-slate-100 p-1 rounded-xl h-11 inline-flex w-auto">
            <TabsTrigger value="all" className="rounded-lg text-sm px-4 h-9 cursor-pointer">
              All Discussions
            </TabsTrigger>
            {CATEGORIES.map((cat) => (
              <TabsTrigger key={cat} value={cat} className="rounded-lg text-sm px-4 h-9 cursor-pointer">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Search Input bar */}
      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          aria-label="Search discussions"
          placeholder="Search questions by keyword..."
          value={currentSearch}
          onChange={(e) => updateFilters("search", e.target.value)}
          className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
        />
      </div>
    </div>
  );
}
