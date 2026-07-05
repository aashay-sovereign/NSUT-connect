"use server";

import { revalidatePath } from "next/cache";
import { bookingRequestSchema } from "@/lib/validations";
import { createBookingRequest, updateBookingRequestStatus } from "@/lib/supabase/data";
import { BookingRequest } from "@/types";

export async function createBookingRequestAction(data: {
  student_name: string;
  student_email: string;
  mentor_id: string;
  topic: string;
  message: string;
  preferred_date: string;
  preferred_time: string;
  session_mode: string;
}) {
  // Validate request
  const validated = bookingRequestSchema.parse(data);

  // Write to DB / Mock store
  const newBooking = await createBookingRequest(validated);

  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/requests");

  return { success: true, booking: newBooking };
}

export async function updateBookingStatusAction(id: string, status: BookingRequest["status"]) {
  const updated = await updateBookingRequestStatus(id, status);
  if (!updated) {
    return { success: false, error: "Booking request not found" };
  }

  revalidatePath("/dashboard/overview");
  revalidatePath("/dashboard/requests");

  return { success: true, booking: updated };
}
