import React from "react";
import { getForumPosts } from "@/lib/supabase/data";
import { ForumPostCard } from "@/components/forum/forum-post-card";
import { ForumFilters } from "@/components/forum/forum-filters";
import { CreatePostDialog } from "@/components/forum/create-post-dialog";
import { MessageSquare, Heart } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ForumPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const allPosts = await getForumPosts();
  const params = await searchParams;

  const search = params.search?.toLowerCase() || "";
  const category = params.category || "all";

  // Filter posts
  const filteredPosts = allPosts.filter((post) => {
    // Search match
    const matchesSearch =
      search === "" ||
      post.title.toLowerCase().includes(search) ||
      post.content.toLowerCase().includes(search) ||
      post.author_name.toLowerCase().includes(search);

    // Category match
    const matchesCategory = category === "all" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            <MessageSquare className="h-4 w-4" />
            <span>Community Forum</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Open Discussion Board
          </h1>
          <p className="text-slate-500 mt-1">
            Ask career/academic questions, share resources, and get guidance directly from experienced NSUT alumni.
          </p>
        </div>
        <div className="shrink-0">
          <CreatePostDialog />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <ForumFilters />
      </div>

      {/* Posts Count */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
          {filteredPosts.length} {filteredPosts.length === 1 ? "Discussion" : "Discussions"}
        </span>
      </div>

      {/* Discussion Board Stack */}
      {filteredPosts.length > 0 ? (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <ForumPostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-2xl p-16 text-center bg-white shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 mb-4">
            <MessageSquare className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No discussions found</h3>
          <p className="text-sm text-slate-500 max-w-md mt-1 leading-relaxed">
            Try adjusting your search query, selecting another category tab, or click the button above to ask a new question.
          </p>
        </div>
      )}
    </div>
  );
}
