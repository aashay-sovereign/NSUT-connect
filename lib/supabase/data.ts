import { Mentor, BookingRequest, ForumPost, ForumReply } from "@/types";
import { mockMentors, mockBookingRequests, mockForumPosts, mockForumReplies } from "./mock-data";

// Keep a persistent mock store in global scope on server/client
interface MockDatabase {
  mentors: Mentor[];
  bookingRequests: BookingRequest[];
  forumPosts: ForumPost[];
  forumReplies: ForumReply[];
}

const globalForDb = globalThis as unknown as {
  mockDb: MockDatabase | undefined;
};

if (!globalForDb.mockDb) {
  globalForDb.mockDb = {
    mentors: [...mockMentors],
    bookingRequests: [...mockBookingRequests],
    forumPosts: [...mockForumPosts],
    forumReplies: [...mockForumReplies],
  };
}

const db = globalForDb.mockDb;

// Helper to determine if we should use real Supabase
const hasSupabase = () => {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://placeholder-url.supabase.co" &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "placeholder-anon-key"
  );
};

// Data functions
export async function getMentors(): Promise<Mentor[]> {
  if (hasSupabase()) {
    // Standard Supabase implementation could be placed here:
    // const { data, error } = await supabase.from('mentors').select('*');
    // return data || [];
  }
  return db.mentors;
}

export async function getMentorById(id: string): Promise<Mentor | null> {
  const mentors = await getMentors();
  return mentors.find((m) => m.id === id) || null;
}

export async function createMentor(mentorData: Omit<Mentor, "id" | "created_at">): Promise<Mentor> {
  const newMentor: Mentor = {
    ...mentorData,
    id: `m_${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  db.mentors.unshift(newMentor);
  return newMentor;
}

export async function updateMentor(id: string, mentorData: Partial<Mentor>): Promise<Mentor | null> {
  const idx = db.mentors.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  
  db.mentors[idx] = {
    ...db.mentors[idx],
    ...mentorData,
  };
  return db.mentors[idx];
}

export async function deleteMentor(id: string): Promise<boolean> {
  const index = db.mentors.findIndex((m) => m.id === id);
  if (index !== -1) {
    db.mentors.splice(index, 1);
    // Also delete bookings associated with this mentor
    db.bookingRequests = db.bookingRequests.filter((b) => b.mentor_id !== id);
    return true;
  }
  return false;
}

export async function getBookingRequests(): Promise<BookingRequest[]> {
  const requests = db.bookingRequests;
  const mentors = db.mentors;
  
  // Join mentor details
  return requests.map((req) => ({
    ...req,
    mentor: mentors.find((m) => m.id === req.mentor_id),
  }));
}

export async function createBookingRequest(
  requestData: Omit<BookingRequest, "id" | "status" | "created_at">
): Promise<BookingRequest> {
  const newRequest: BookingRequest = {
    ...requestData,
    id: `b_${Date.now()}`,
    status: "Pending",
    created_at: new Date().toISOString(),
  };
  db.bookingRequests.unshift(newRequest);
  return newRequest;
}

export async function updateBookingRequestStatus(
  id: string,
  status: BookingRequest["status"]
): Promise<BookingRequest | null> {
  const idx = db.bookingRequests.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  
  db.bookingRequests[idx] = {
    ...db.bookingRequests[idx],
    status,
  };
  return db.bookingRequests[idx];
}

export async function getForumPosts(): Promise<ForumPost[]> {
  const posts = db.forumPosts;
  const replies = db.forumReplies;
  
  // Calculate reply counts
  return posts.map((post) => ({
    ...post,
    reply_count: replies.filter((rep) => rep.post_id === post.id).length,
  })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function getForumPostById(id: string): Promise<ForumPost | null> {
  const posts = await getForumPosts();
  return posts.find((p) => p.id === id) || null;
}

export async function createForumPost(postData: Omit<ForumPost, "id" | "created_at">): Promise<ForumPost> {
  const newPost: ForumPost = {
    ...postData,
    id: `f_${Date.now()}`,
    created_at: new Date().toISOString(),
    reply_count: 0,
  };
  db.forumPosts.unshift(newPost);
  return newPost;
}

export async function deleteForumPost(id: string): Promise<boolean> {
  const idx = db.forumPosts.findIndex((p) => p.id === id);
  if (idx !== -1) {
    db.forumPosts.splice(idx, 1);
    db.forumReplies = db.forumReplies.filter((r) => r.post_id !== id);
    return true;
  }
  return false;
}

export async function getForumReplies(postId: string): Promise<ForumReply[]> {
  return db.forumReplies
    .filter((rep) => rep.post_id === postId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

export async function createForumReply(
  replyData: Omit<ForumReply, "id" | "created_at">
): Promise<ForumReply> {
  const newReply: ForumReply = {
    ...replyData,
    id: `r_${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  db.forumReplies.push(newReply);
  return newReply;
}
