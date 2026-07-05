export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: "student" | "mentor" | "admin";
  created_at: string;
}

export interface Mentor {
  id: string;
  profile_id: string | null;
  name: string;
  email: string;
  domain: string;
  company: string;
  role_title: string;
  experience_years: number;
  bio: string;
  availability: "Available" | "Limited" | "Not Available";
  skills: string[];
  image_url: string | null;
  created_at: string;
}

export interface BookingRequest {
  id: string;
  mentor_id: string;
  student_name: string;
  student_email: string;
  topic: string;
  message: string;
  preferred_date: string;
  preferred_time: string;
  session_mode: string;
  status: "Pending" | "Accepted" | "Rejected" | "Completed";
  created_at: string;
  mentor?: Mentor;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category: string;
  author_name: string;
  author_email: string | null;
  created_at: string;
  reply_count?: number;
}

export interface ForumReply {
  id: string;
  post_id: string;
  content: string;
  author_name: string;
  author_email: string | null;
  created_at: string;
}

export const DOMAINS = [
  "Software",
  "Core ECE",
  "Product",
  "Finance",
  "Research",
  "Higher Studies",
] as const;

export const CATEGORIES = [
  "Career",
  "Internship",
  "Placement",
  "Core ECE",
  "Software",
  "Higher Studies",
  "General",
] as const;

export const SESSION_MODES = [
  "Google Meet",
  "Phone Call",
  "In-person",
  "Other",
] as const;

export const AVAILABILITY_STATUSES = [
  "Available",
  "Limited",
  "Not Available",
] as const;

export const BOOKING_STATUSES = [
  "Pending",
  "Accepted",
  "Rejected",
  "Completed",
] as const;
