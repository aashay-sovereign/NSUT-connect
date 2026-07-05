"use server";

import { revalidatePath } from "next/cache";
import { mentorFormSchema } from "@/lib/validations";
import { createMentor, updateMentor, deleteMentor } from "@/lib/supabase/data";

export async function createMentorAction(data: {
  name: string;
  email: string;
  domain: string;
  company: string;
  role_title: string;
  experience_years: number;
  bio: string;
  availability: "Available" | "Limited" | "Not Available";
  skills: string; // Comma-separated string from client
}) {
  const validated = mentorFormSchema.parse(data);

  // Split skills into array
  const skillsArray = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const newMentor = await createMentor({
    ...validated,
    skills: skillsArray,
    profile_id: null,
    image_url: null,
  });

  revalidatePath("/mentors");
  revalidatePath(`/mentors/${newMentor.id}`);
  revalidatePath("/dashboard/mentors");
  revalidatePath("/dashboard/overview");
  revalidatePath("/");

  return { success: true, mentor: newMentor };
}

export async function updateMentorAction(
  id: string,
  data: {
    name: string;
    email: string;
    domain: string;
    company: string;
    role_title: string;
    experience_years: number;
    bio: string;
    availability: "Available" | "Limited" | "Not Available";
    skills: string; // Comma-separated string from client
  }
) {
  const validated = mentorFormSchema.parse(data);

  // Split skills into array
  const skillsArray = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const updated = await updateMentor(id, {
    ...validated,
    skills: skillsArray,
  });

  if (!updated) {
    return { success: false, error: "Mentor profile not found" };
  }

  revalidatePath("/mentors");
  revalidatePath(`/mentors/${id}`);
  revalidatePath("/dashboard/mentors");
  revalidatePath("/dashboard/overview");
  revalidatePath("/");

  return { success: true, mentor: updated };
}

export async function deleteMentorAction(id: string) {
  const success = await deleteMentor(id);
  if (!success) {
    return { success: false, error: "Failed to delete mentor profile" };
  }

  revalidatePath("/mentors");
  revalidatePath("/dashboard/mentors");
  revalidatePath("/dashboard/overview");
  revalidatePath("/");

  return { success: true };
}
