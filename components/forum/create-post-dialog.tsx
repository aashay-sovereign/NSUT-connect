"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { forumPostSchema, ForumPostFormData } from "@/lib/validations";
import { createForumPostAction } from "@/app/actions/forum";
import { useAuth } from "@/lib/supabase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CATEGORIES } from "@/types";
import { Loader2, Plus, PenSquare } from "lucide-react";

export function CreatePostDialog() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ForumPostFormData>({
    resolver: zodResolver(forumPostSchema),
    defaultValues: {
      title: "",
      content: "",
      category: "",
      author_name: user?.full_name || "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("author_name", user.full_name);
    }
  }, [user, setValue]);

  const onSubmit = async (data: ForumPostFormData) => {
    setIsSubmitting(true);
    try {
      const response = await createForumPostAction({
        ...data,
        author_email: user?.email || null,
      });

      if (response.success) {
        toast.success("Discussion post created successfully!");
        reset({
          title: "",
          content: "",
          category: "",
          author_name: user?.full_name || "",
        });
        setIsOpen(false);
      } else {
        toast.error("Failed to create post. Please try again.");
      }
    } catch (e) {
      console.error(e);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 rounded-xl shadow-md gap-2" />
        }
      >
        <Plus className="h-4 w-4" />
        <span>Ask a Question</span>
      </DialogTrigger>

      <DialogContent className="max-w-lg sm:rounded-2xl p-6 bg-white">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <PenSquare className="h-5 w-5 text-indigo-500" />
            <span>Create Discussion Post</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Post Title */}
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs font-semibold text-slate-700">Question Title</Label>
            <Input
              id="title"
              placeholder="e.g. How to prepare for system design rounds?"
              {...register("title")}
              className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
            />
            {errors.title && (
              <p className="text-xs text-rose-500 font-semibold">{errors.title.message}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label htmlFor="category" className="text-xs font-semibold text-slate-700">Category</Label>
            <Select
              onValueChange={(value) => {
                if (value !== null) setValue("category", value);
              }}
              defaultValue=""
            >
              <SelectTrigger id="category" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat} className="cursor-pointer rounded-lg">
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-xs text-rose-500 font-semibold">{errors.category.message}</p>
            )}
          </div>

          {/* Author Name */}
          <div className="space-y-1.5">
            <Label htmlFor="author_name" className="text-xs font-semibold text-slate-700">Author Name</Label>
            <Input
              id="author_name"
              placeholder="Your name"
              {...register("author_name")}
              className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
            />
            {errors.author_name && (
              <p className="text-xs text-rose-500 font-semibold">{errors.author_name.message}</p>
            )}
          </div>

          {/* Content */}
          <div className="space-y-1.5">
            <Label htmlFor="content" className="text-xs font-semibold text-slate-700">Description / Details</Label>
            <Textarea
              id="content"
              rows={4}
              placeholder="Provide context, links, details of your question or topic so peers and mentors can answer thoroughly..."
              {...register("content")}
              className="border-slate-200 focus-visible:ring-indigo-500 rounded-xl resize-none"
            />
            {errors.content && (
              <p className="text-xs text-rose-500 font-semibold">{errors.content.message}</p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="rounded-xl font-semibold border-none"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl px-5 h-10 shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                  <span>Creating...</span>
                </>
              ) : (
                <span>Post Question</span>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
