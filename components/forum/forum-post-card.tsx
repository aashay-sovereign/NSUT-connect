import React from "react";
import Link from "next/link";
import { ForumPost } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Calendar, User, ArrowRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ForumPostCardProps {
  post: ForumPost;
}

export function ForumPostCard({ post }: ForumPostCardProps) {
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
    <Card className="rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-all duration-300 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <Badge variant="secondary" className={`font-semibold border-none rounded-full px-2.5 py-0.5 text-xs ${getCategoryColor(post.category)}`}>
            {post.category}
          </Badge>
          
          <div className="flex items-center gap-1 text-slate-400 text-xs font-medium">
            <Calendar className="h-3.5 w-3.5" />
            <span>{getFormattedDate(post.created_at)}</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/forum/${post.id}`} className="block group">
          <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
            {post.title}
          </h3>
        </Link>

        {/* Preview */}
        <p className="text-slate-500 text-sm leading-relaxed mt-2 line-clamp-2">
          {post.content}
        </p>

        {/* Footer info */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 mt-5">
          <div className="flex items-center gap-2 text-slate-600 text-xs font-semibold">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <User className="h-3.5 w-3.5" />
            </div>
            <span>{post.author_name}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Reply Count */}
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
              <MessageSquare className="h-4 w-4 text-slate-400" />
              <span>{post.reply_count || 0} {post.reply_count === 1 ? "reply" : "replies"}</span>
            </div>

            {/* Read Button */}
            <Link
              href={`/forum/${post.id}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors group"
            >
              <span>View Post</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
