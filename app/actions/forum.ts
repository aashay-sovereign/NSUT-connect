"use server";

import { revalidatePath } from "next/cache";
import { forumPostSchema, forumReplySchema } from "@/lib/validations";
import { createForumPost, createForumReply, deleteForumPost } from "@/lib/supabase/data";

export async function createForumPostAction(data: {
  title: string;
  content: string;
  category: string;
  author_name: string;
  author_email: string | null;
}) {
  const validated = forumPostSchema.parse(data);

  const newPost = await createForumPost({
    ...validated,
    author_email: data.author_email,
  });

  revalidatePath("/forum");
  revalidatePath("/dashboard/forum");
  revalidatePath("/dashboard/overview");

  return { success: true, post: newPost };
}

export async function createForumReplyAction(data: {
  post_id: string;
  content: string;
  author_name: string;
  author_email: string | null;
}) {
  const validated = forumReplySchema.parse({
    content: data.content,
    author_name: data.author_name,
  });

  const newReply = await createForumReply({
    post_id: data.post_id,
    content: validated.content,
    author_name: validated.author_name,
    author_email: data.author_email,
  });

  revalidatePath(`/forum/${data.post_id}`);
  revalidatePath("/forum");
  revalidatePath("/dashboard/forum");

  return { success: true, reply: newReply };
}

export async function deleteForumPostAction(id: string) {
  const deleted = await deleteForumPost(id);
  if (!deleted) {
    return { success: false, error: "Forum post not found" };
  }

  revalidatePath("/forum");
  revalidatePath("/dashboard/forum");
  revalidatePath("/dashboard/overview");

  return { success: true };
}
