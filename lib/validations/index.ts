import { z } from "zod";

export const bookingRequestSchema = z.object({
  student_name: z.string().min(2, "Name must be at least 2 characters"),
  student_email: z.string().email("Please enter a valid email"),
  mentor_id: z.string().min(1, "Please select a mentor"),
  topic: z.string().min(2, "Topic is required"),
  message: z
    .string()
    .min(10, "Please describe what help you need (at least 10 characters)"),
  preferred_date: z.string().min(1, "Please select a date"),
  preferred_time: z.string().min(1, "Please select a time"),
  session_mode: z.string().min(1, "Please select a session mode"),
});

export const forumPostSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  content: z
    .string()
    .min(20, "Content must be at least 20 characters"),
  category: z.string().min(1, "Please select a category"),
  author_name: z.string().min(2, "Name is required"),
});

export const forumReplySchema = z.object({
  content: z.string().min(3, "Reply must be at least 3 characters"),
  author_name: z.string().min(2, "Name is required"),
});

export const mentorFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  domain: z.string().min(1, "Please select a domain"),
  company: z.string().min(1, "Company is required"),
  role_title: z.string().min(1, "Role title is required"),
  experience_years: z.coerce
    .number()
    .min(0, "Experience must be 0 or more")
    .max(50, "Experience seems too high"),
  bio: z.string().min(20, "Bio must be at least 20 characters"),
  availability: z.enum(["Available", "Limited", "Not Available"]),
  skills: z.string().min(1, "Please add at least one skill"),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "mentor", "admin"]),
});

export type BookingRequestFormData = z.infer<typeof bookingRequestSchema>;
export type ForumPostFormData = z.infer<typeof forumPostSchema>;
export type ForumReplyFormData = z.infer<typeof forumReplySchema>;
export type MentorFormData = z.infer<typeof mentorFormSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
