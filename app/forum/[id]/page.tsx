import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getForumPostById, getForumReplies } from "@/lib/supabase/data";
import { ReplyForm } from "@/components/forum/reply-form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, MessageSquare, User, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const dynamic = "force-dynamic";

interface ForumPostDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ForumPostDetailPage({ params }: ForumPostDetailPageProps) {
  const { id } = await params;
  
  const post = await getForumPostById(id);
  if (!post) {
    notFound();
  }

  const replies = await getForumReplies(id);

  // Safe date helper
  const getFormattedDate = (dateStr: string) => {
    try {
      return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
    } catch (e) {
      return "recently";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Software":
        return "bg-blue-50 text-blue-700";
      case "Core ECE":
        return "bg-purple-50 text-purple-700";
      case "Placement":
        return "bg-emerald-50 text-emerald-700";
      case "Internship":
        return "bg-teal-50 text-teal-700";
      case "Higher Studies":
        return "bg-amber-50 text-amber-700";
      case "Career":
        return "bg-indigo-50 text-indigo-700";
      default:
        return "bg-slate-50 text-slate-700";
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link
        href="/forum"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-indigo-600 mb-6 transition-colors group"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        <span>Back to Forum</span>
      </Link>

      {/* Main Post Card */}
      <Card className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden mb-8">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <Badge variant="secondary" className={`font-semibold border-none rounded-full px-2.5 py-0.5 text-xs ${getCategoryColor(post.category)}`}>
              {post.category}
            </Badge>
            
            <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
              <Calendar className="h-3.5 w-3.5" />
              <span>{getFormattedDate(post.created_at)}</span>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {post.title}
          </h1>

          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mt-3 mb-6 pb-4 border-b border-slate-100">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <User className="h-3.5 w-3.5" />
            </div>
            <span>Asked by <strong className="text-slate-700 font-semibold">{post.author_name}</strong></span>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
            {post.content}
          </p>
        </CardContent>
      </Card>

      {/* Replies Title */}
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="h-5 w-5 text-indigo-500" />
        <h2 className="text-lg font-bold text-slate-950">
          Replies ({replies.length})
        </h2>
      </div>

      {/* Replies List */}
      <div className="space-y-4 mb-8">
        {replies.length > 0 ? (
          replies.map((reply) => (
            <Card key={reply.id} className="rounded-2xl border border-slate-200 bg-slate-50/40 shadow-none">
              <CardContent className="p-5">
                <div className="flex items-center justify-between gap-4 mb-3 border-b border-slate-100/80 pb-2">
                  <div className="flex items-center gap-2 text-slate-600 text-xs font-semibold">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                      <User className="h-3.5 w-3.5" />
                    </div>
                    <span>{reply.author_name}</span>
                  </div>
                  <span className="text-slate-400 text-3xs font-semibold">
                    {getFormattedDate(reply.created_at)}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {reply.content}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="border border-dashed border-slate-200 rounded-2xl p-8 text-center bg-white">
            <p className="text-sm text-slate-400">No replies yet. Be the first to answer this question!</p>
          </div>
        )}
      </div>

      {/* Reply Form */}
      <div>
        <ReplyForm postId={post.id} />
      </div>
    </div>
  );
}
