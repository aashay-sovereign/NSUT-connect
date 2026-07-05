"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { bookingRequestSchema, BookingRequestFormData } from "@/lib/validations";
import { createBookingRequestAction } from "@/app/actions/booking";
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
import { SESSION_MODES } from "@/types";
import { Loader2, Send } from "lucide-react";

interface BookingRequestFormProps {
  mentorId: string;
  mentorName: string;
  onSuccess?: () => void;
}

export function BookingRequestForm({ mentorId, mentorName, onSuccess }: BookingRequestFormProps) {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingRequestFormData>({
    resolver: zodResolver(bookingRequestSchema),
    defaultValues: {
      student_name: user?.full_name || "",
      student_email: user?.email || "",
      mentor_id: mentorId,
      topic: "",
      message: "",
      preferred_date: "",
      preferred_time: "",
      session_mode: "Google Meet",
    },
  });

  // Prefill user details if user logs in
  useEffect(() => {
    if (user) {
      setValue("student_name", user.full_name);
      setValue("student_email", user.email);
    }
  }, [user, setValue]);

  const onSubmit = async (data: BookingRequestFormData) => {
    setIsSubmitting(true);
    try {
      const response = await createBookingRequestAction(data);
      if (response.success) {
        toast.success("Mentorship booking request sent successfully!");
        reset({
          student_name: user?.full_name || "",
          student_email: user?.email || "",
          mentor_id: mentorId,
          topic: "",
          message: "",
          preferred_date: "",
          preferred_time: "",
          session_mode: "Google Meet",
        });
        if (onSuccess) {
          onSuccess();
        }
      } else {
        toast.error("Failed to submit request. Please try again.");
      }
    } catch (e) {
      console.error(e);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-slate-500 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
          Requesting session with: <strong className="text-slate-800">{mentorName}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Student Name */}
        <div className="space-y-1.5">
          <Label htmlFor="student_name" className="text-xs font-semibold text-slate-700">Student Name</Label>
          <Input
            id="student_name"
            placeholder="Your full name"
            {...register("student_name")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.student_name && (
            <p className="text-xs text-rose-500 font-semibold">{errors.student_name.message}</p>
          )}
        </div>

        {/* Student Email */}
        <div className="space-y-1.5">
          <Label htmlFor="student_email" className="text-xs font-semibold text-slate-700">Student Email</Label>
          <Input
            id="student_email"
            type="email"
            placeholder="yourname@nsut.ac.in"
            {...register("student_email")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.student_email && (
            <p className="text-xs text-rose-500 font-semibold">{errors.student_email.message}</p>
          )}
        </div>
      </div>

      {/* Session Topic */}
      <div className="space-y-1.5">
        <Label htmlFor="topic" className="text-xs font-semibold text-slate-700">Session Topic / Area of Interest</Label>
        <Input
          id="topic"
          placeholder="e.g. MS Application Review, SDE Interview Prep, Core Job Guidance"
          {...register("topic")}
          className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
        />
        {errors.topic && (
          <p className="text-xs text-rose-500 font-semibold">{errors.topic.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-xs font-semibold text-slate-700">What specific help do you need?</Label>
        <Textarea
          id="message"
          rows={3}
          placeholder="Briefly explain your questions, goals, and any relevant background information so the mentor can prepare..."
          {...register("message")}
          className="border-slate-200 focus-visible:ring-indigo-500 rounded-xl resize-none"
        />
        {errors.message && (
          <p className="text-xs text-rose-500 font-semibold">{errors.message.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Preferred Date */}
        <div className="space-y-1.5">
          <Label htmlFor="preferred_date" className="text-xs font-semibold text-slate-700">Preferred Date</Label>
          <Input
            id="preferred_date"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            {...register("preferred_date")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.preferred_date && (
            <p className="text-xs text-rose-500 font-semibold">{errors.preferred_date.message}</p>
          )}
        </div>

        {/* Preferred Time */}
        <div className="space-y-1.5">
          <Label htmlFor="preferred_time" className="text-xs font-semibold text-slate-700">Preferred Time Slot</Label>
          <Select
            onValueChange={(value) => {
              if (value !== null) setValue("preferred_time", value);
            }}
            defaultValue=""
          >
            <SelectTrigger id="preferred_time" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
              <SelectValue placeholder="Select a slot" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="10:00 AM - 11:00 AM" className="cursor-pointer">10:00 AM - 11:00 AM</SelectItem>
              <SelectItem value="12:00 PM - 01:00 PM" className="cursor-pointer">12:00 PM - 01:00 PM</SelectItem>
              <SelectItem value="03:00 PM - 04:00 PM" className="cursor-pointer">03:00 PM - 04:00 PM</SelectItem>
              <SelectItem value="05:00 PM - 06:00 PM" className="cursor-pointer">05:00 PM - 06:00 PM</SelectItem>
              <SelectItem value="07:00 PM - 08:00 PM" className="cursor-pointer">07:00 PM - 08:00 PM</SelectItem>
              <SelectItem value="08:00 PM - 09:00 PM" className="cursor-pointer">08:00 PM - 09:00 PM</SelectItem>
            </SelectContent>
          </Select>
          {errors.preferred_time && (
            <p className="text-xs text-rose-500 font-semibold">{errors.preferred_time.message}</p>
          )}
        </div>

        {/* Session Mode */}
        <div className="space-y-1.5">
          <Label htmlFor="session_mode" className="text-xs font-semibold text-slate-700">Session Mode</Label>
          <Select
            onValueChange={(value) => {
              if (value !== null) setValue("session_mode", value);
            }}
            defaultValue="Google Meet"
          >
            <SelectTrigger id="session_mode" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
              <SelectValue placeholder="Mode" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {SESSION_MODES.map((mode) => (
                <SelectItem key={mode} value={mode} className="cursor-pointer">
                  {mode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.session_mode && (
            <p className="text-xs text-rose-500 font-semibold">{errors.session_mode.message}</p>
          )}
        </div>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Booking Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Request to {mentorName}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
