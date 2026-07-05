"use client";

import React, { useState } from "react";
import { Mentor } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BookingRequestForm } from "@/components/forms/booking-request-form";
import { Calendar, Briefcase, Mail, CheckCircle2, AlertCircle, XCircle } from "lucide-react";

interface MentorDetailsClientProps {
  mentor: Mentor;
  initialOpen?: boolean;
}

export function MentorDetailsClient({ mentor, initialOpen = false }: MentorDetailsClientProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const getStatusIcon = (status: Mentor["availability"]) => {
    switch (status) {
      case "Available":
        return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
      case "Limited":
        return <AlertCircle className="h-5 w-5 text-amber-500" />;
      case "Not Available":
        return <XCircle className="h-5 w-5 text-rose-500" />;
    }
  };

  const getAvailabilityClass = (status: Mentor["availability"]) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Limited":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Not Available":
        return "bg-rose-50 text-rose-700 border-rose-100";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center justify-between border-t border-slate-100 pt-6">
        {/* Availability details */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${getAvailabilityClass(mentor.availability)}`}>
            {getStatusIcon(mentor.availability)}
            <span>Availability: {mentor.availability}</span>
          </div>
          {mentor.availability !== "Not Available" && (
            <span className="text-xs text-slate-500 font-medium">Usually replies in 48 hours</span>
          )}
        </div>

        {/* Action Button */}
        <div>
          <DialogTrigger
            render={
              <Button
                disabled={mentor.availability === "Not Available"}
                className="w-full md:w-auto h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 rounded-xl shadow-md disabled:bg-slate-100 disabled:text-slate-400"
              />
            }
          >
            Request 1-on-1 Session
          </DialogTrigger>
        </div>
      </div>

      <DialogContent className="max-w-lg sm:rounded-2xl p-6 bg-white overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-xl font-bold text-slate-900">Request Mentorship</DialogTitle>
        </DialogHeader>
        <BookingRequestForm
          mentorId={mentor.id}
          mentorName={mentor.name}
          onSuccess={() => setIsOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
