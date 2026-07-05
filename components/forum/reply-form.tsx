"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { forumReplySchema, ForumReplyFormData } from "@/lib/validations";
import { createForumReplyAction } from "@/app/actions/forum";
import { useAuth } from "@/lib/supabase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, MessageSquare, Send } from "lucide-react";

interface ReplyFormProps {
  postId: string;
}

export function ReplyForm({ postId }: ReplyFormProps) {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ForumReplyFormData>({
    resolver: zodResolver(forumReplySchema),
    defaultValues: {
      content: "",
      author_name: user?.full_name || "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("author_name", user.full_name);
    }
  }, [user, setValue]);

  const onSubmit = async (data: ForumReplyFormData) => {
    setIsSubmitting(true);
    try {
      const response = await createForumReplyAction({
        post_id: postId,
        content: data.content,
        author_name: data.author_name,
        author_email: user?.email || null,
      });

      if (response.success) {
        toast.success("Comment added successfully!");
        reset({
          content: "",
          author_name: user?.full_name || "",
        });
      } else {
        toast.error("Failed to add comment. Please try again.");
      }
    } catch (e) {
      console.error(e);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <MessageSquare className="h-4.5 w-4.5 text-indigo-500" />
        <h3 className="font-bold text-slate-900 text-sm">Add a Comment</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name input */}
        <div className="space-y-1.5">
          <Label htmlFor="reply_author_name" className="text-xs font-semibold text-slate-700">Your Name</Label>
          <Input
            id="reply_author_name"
            placeholder="Name displayed"
            {...register("author_name")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.author_name && (
            <p className="text-xs text-rose-500 font-semibold">{errors.author_name.message}</p>
          )}
        </div>
      </div>

      {/* Reply Content */}
      <div className="space-y-1.5">
        <Label htmlFor="reply_content" className="text-xs font-semibold text-slate-700">Comment Message</Label>
        <Textarea
          id="reply_content"
          rows={3}
          placeholder="Share your advice, links, or follow-up question here..."
          {...register("content")}
          className="border-slate-200 focus-visible:ring-indigo-500 rounded-xl resize-none"
        />
        {errors.content && (
          <p className="text-xs text-rose-500 font-semibold">{errors.content.message}</p>
        )}
      </div>

      <div className="pt-1 flex justify-end">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-5 shadow-sm gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Adding Comment...</span>
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              <span>Submit Comment</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
