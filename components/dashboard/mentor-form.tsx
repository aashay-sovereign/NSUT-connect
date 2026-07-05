"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { mentorFormSchema, MentorFormData } from "@/lib/validations";
import { createMentorAction, updateMentorAction } from "@/app/actions/mentors";
import { Mentor, DOMAINS } from "@/types";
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
import { Loader2, Save } from "lucide-react";

interface MentorFormProps {
  mentor?: Mentor | null;
  onSuccess?: () => void;
}

export function MentorForm({ mentor, onSuccess }: MentorFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEdit = !!mentor;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<MentorFormData>({
    resolver: zodResolver(mentorFormSchema),
    defaultValues: {
      name: mentor?.name || "",
      email: mentor?.email || "",
      domain: mentor?.domain || "",
      company: mentor?.company || "",
      role_title: mentor?.role_title || "",
      experience_years: mentor?.experience_years || 0,
      bio: mentor?.bio || "",
      availability: mentor?.availability || "Available",
      skills: mentor?.skills.join(", ") || "",
    },
  });

  const onSubmit = async (data: MentorFormData) => {
    setIsSubmitting(true);
    try {
      let response;
      if (isEdit && mentor) {
        response = await updateMentorAction(mentor.id, data);
      } else {
        response = await createMentorAction(data);
      }

      if (response.success) {
        toast.success(`Mentor profile ${isEdit ? "updated" : "created"} successfully!`);
        if (onSuccess) onSuccess();
      } else {
        toast.error("error" in response ? response.error : "Failed to save profile. Please try again.");
      }
    } catch (e) {
      console.error(e);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_name" className="text-xs font-semibold text-slate-700">Full Name</Label>
          <Input
            id="mentor_name"
            placeholder="Aarav Sharma"
            {...register("name")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.name && (
            <p className="text-xs text-rose-500 font-semibold">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_email" className="text-xs font-semibold text-slate-700">Email</Label>
          <Input
            id="mentor_email"
            type="email"
            placeholder="aarav@google.com"
            {...register("email")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.email && (
            <p className="text-xs text-rose-500 font-semibold">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Domain */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_domain" className="text-xs font-semibold text-slate-700">Domain</Label>
          <Select
            onValueChange={(value) => {
              if (value !== null) setValue("domain", value);
            }}
            defaultValue={mentor?.domain || ""}
          >
            <SelectTrigger id="mentor_domain" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
              <SelectValue placeholder="Domain" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {DOMAINS.map((domain) => (
                <SelectItem key={domain} value={domain} className="cursor-pointer">
                  {domain}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.domain && (
            <p className="text-xs text-rose-500 font-semibold">{errors.domain.message}</p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_company" className="text-xs font-semibold text-slate-700">Company</Label>
          <Input
            id="mentor_company"
            placeholder="Google"
            {...register("company")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.company && (
            <p className="text-xs text-rose-500 font-semibold">{errors.company.message}</p>
          )}
        </div>

        {/* Role Title */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_role_title" className="text-xs font-semibold text-slate-700">Role Title</Label>
          <Input
            id="mentor_role_title"
            placeholder="SDE-2"
            {...register("role_title")}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.role_title && (
            <p className="text-xs text-rose-500 font-semibold">{errors.role_title.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Experience years */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_exp" className="text-xs font-semibold text-slate-700">Years of Experience</Label>
          <Input
            id="mentor_exp"
            type="number"
            {...register("experience_years", { valueAsNumber: true })}
            className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
          />
          {errors.experience_years && (
            <p className="text-xs text-rose-500 font-semibold">{errors.experience_years.message}</p>
          )}
        </div>

        {/* Availability */}
        <div className="space-y-1.5">
          <Label htmlFor="mentor_avail" className="text-xs font-semibold text-slate-700">Availability</Label>
          <Select
            onValueChange={(value) => {
              if (value === "Available" || value === "Limited" || value === "Not Available") {
                setValue("availability", value);
              }
            }}
            defaultValue={mentor?.availability || "Available"}
          >
            <SelectTrigger id="mentor_avail" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
              <SelectValue placeholder="Availability" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="Available" className="cursor-pointer">Available</SelectItem>
              <SelectItem value="Limited" className="cursor-pointer">Limited</SelectItem>
              <SelectItem value="Not Available" className="cursor-pointer">Not Available</SelectItem>
            </SelectContent>
          </Select>
          {errors.availability && (
            <p className="text-xs text-rose-500 font-semibold">{errors.availability.message}</p>
          )}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-1.5">
        <Label htmlFor="mentor_skills" className="text-xs font-semibold text-slate-700">Skills / Tags (comma-separated)</Label>
        <Input
          id="mentor_skills"
          placeholder="System Design, DSA, React, Node.js"
          {...register("skills")}
          className="h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
        />
        {errors.skills && (
          <p className="text-xs text-rose-500 font-semibold">{errors.skills.message}</p>
        )}
      </div>

      {/* Bio */}
      <div className="space-y-1.5">
        <Label htmlFor="mentor_bio" className="text-xs font-semibold text-slate-700">Bio Statement</Label>
        <Textarea
          id="mentor_bio"
          rows={3}
          placeholder="Summarize your professional experience, graduation year from NSUT, and how you can help students..."
          {...register("bio")}
          className="border-slate-200 focus-visible:ring-indigo-500 rounded-xl resize-none"
        />
        {errors.bio && (
          <p className="text-xs text-rose-500 font-semibold">{errors.bio.message}</p>
        )}
      </div>

      <div className="pt-3 flex justify-end gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto h-10 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all gap-1.5 px-6"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>{isEdit ? "Update Profile" : "Create Profile"}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
