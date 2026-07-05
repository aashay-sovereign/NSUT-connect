"use client";

import React, { useState, useEffect } from "react";
import { getForumPosts } from "@/lib/supabase/data";
import { deleteForumPostAction } from "@/app/actions/forum";
import { useAuth } from "@/lib/supabase/auth";
import { ForumPost } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { format } from "date-fns";
import Link from "next/link";
import { Trash2, ArrowUpRight, ShieldAlert, Loader2, ShieldX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function DashboardForumPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  
  // Delete confirm dialog state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<ForumPost | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchPosts = async () => {
    try {
      const data = await getForumPosts();
      setPosts(data);
      setLoadError(null);
    } catch (error) {
      console.error(error);
      setLoadError("Forum posts could not be loaded. Please try again.");
      toast.error("Failed to load forum posts list");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    void getForumPosts()
      .then((data) => {
        if (isCancelled) return;
        setPosts(data);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (isCancelled) return;
        console.error(error);
        setLoadError("Forum posts could not be loaded. Please try again.");
        toast.error("Failed to load forum posts list");
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const confirmDelete = (post: ForumPost) => {
    setPostToDelete(post);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!postToDelete) return;
    setIsDeleting(true);
    try {
      const res = await deleteForumPostAction(postToDelete.id);
      if (res.success) {
        toast.success("Discussion post deleted successfully!");
        setDeleteOpen(false);
        setPostToDelete(null);
        fetchPosts();
      } else {
        toast.error(res.error || "Failed to delete discussion post");
      }
    } catch (e) {
      console.error(e);
      toast.error("An error occurred while deleting.");
    } finally {
      setIsDeleting(false);
    }
  };

  const getFormattedDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMM dd, yyyy");
    } catch {
      return dateStr;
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

  // Check write permission
  const canManage = user?.role === "admin";

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3 text-center" role="alert">
        <p className="text-sm font-medium text-slate-600">{loadError}</p>
        <Button
          variant="outline"
          onClick={() => {
            setIsLoading(true);
            void fetchPosts();
          }}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Forum Moderation</h1>
        <p className="text-xs text-slate-500">Monitor community content, reply analytics, and prune inappropriate posts.</p>
      </div>

      {/* Permission banner */}
      {!canManage && (
        <Card className="bg-amber-50/50 border-amber-100 rounded-2xl shadow-none">
          <CardContent className="flex items-center gap-3 p-4">
            <ShieldX className="h-5 w-5 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-800 leading-normal">
              <strong>View Only Mode:</strong> You are logged in as a <strong>{user?.role}</strong>. Only NSUT Admin Coordinators can moderate or delete discussion threads. Switch roles in the topbar to test administrative moderation features.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Posts Table Card */}
      <Card className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-b border-slate-100">
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Topic Title</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Category</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Author</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Date Posted</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Replies Count</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.length > 0 ? (
                posts.map((post) => (
                  <TableRow key={post.id} className="border-b border-slate-100 hover:bg-slate-55/20 transition-colors">
                    {/* Title & Preview */}
                    <TableCell className="px-6 py-4 max-w-xs font-semibold text-slate-900 text-xs">
                      <div>
                        <span className="block truncate">{post.title}</span>
                        <span className="text-4xs text-slate-400 font-medium line-clamp-1 mt-0.5">{post.content}</span>
                      </div>
                    </TableCell>

                    {/* Category */}
                    <TableCell className="px-6 py-4">
                      <Badge variant="secondary" className={`font-semibold border-none text-3xs px-2 py-0.5 rounded-full ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </Badge>
                    </TableCell>

                    {/* Author */}
                    <TableCell className="px-6 py-4 text-xs font-medium text-slate-700">
                      {post.author_name}
                    </TableCell>

                    {/* Date */}
                    <TableCell className="px-6 py-4 text-xs font-semibold text-slate-600">
                      {getFormattedDate(post.created_at)}
                    </TableCell>

                    {/* Replies */}
                    <TableCell className="px-6 py-4 text-xs font-bold text-slate-800">
                      {post.reply_count || 0} replies
                    </TableCell>

                    {/* Action buttons */}
                    <TableCell className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/forum/${post.id}`}
                          aria-label={`View ${post.title}`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "icon" }),
                            "h-8 w-8 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-lg"
                          )}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {canManage && (
                          <Button
                            aria-label={`Delete ${post.title}`}
                            onClick={() => confirmDelete(post)}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-36 text-center text-slate-400 text-sm">
                    No forum posts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-md sm:rounded-2xl p-6 bg-white">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-500" />
              <span>Moderate Forum Post</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-1">
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete this discussion post: <strong className="text-slate-800">&ldquo;{postToDelete?.title}&rdquo;</strong>? This action will permanently remove the question, description details, and all replies from the database.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="ghost"
                onClick={() => setDeleteOpen(false)}
                className="rounded-xl font-semibold border-none"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl px-5 h-10 shadow-md gap-2"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Delete Thread</span>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
