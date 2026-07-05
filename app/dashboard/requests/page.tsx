"use client";

import React, { useState, useEffect } from "react";
import { getBookingRequests } from "@/lib/supabase/data";
import { updateBookingStatusAction } from "@/app/actions/booking";
import { useAuth } from "@/lib/supabase/auth";
import { BookingRequest } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CalendarDays, Clock, Loader2, ShieldAlert } from "lucide-react";
import { format } from "date-fns";

export default function DashboardRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchRequests = async () => {
    try {
      const data = await getBookingRequests();
      setRequests(data);
      setLoadError(null);
    } catch (error) {
      console.error(error);
      setLoadError("Booking requests could not be loaded. Please try again.");
      toast.error("Failed to load booking requests");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    void getBookingRequests()
      .then((data) => {
        if (isCancelled) return;
        setRequests(data);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (isCancelled) return;
        console.error(error);
        setLoadError("Booking requests could not be loaded. Please try again.");
        toast.error("Failed to load booking requests");
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleStatusChange = async (id: string, newStatus: BookingRequest["status"]) => {
    setUpdatingId(id);
    try {
      const res = await updateBookingStatusAction(id, newStatus);
      if (res.success) {
        toast.success(`Booking status updated to ${newStatus}!`);
        // Refresh local data state
        setRequests((prev) =>
          prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
        );
      } else {
        toast.error(res.error || "Failed to update status");
      }
    } catch (e) {
      console.error(e);
      toast.error("An error occurred during status update.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status: BookingRequest["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Accepted":
        return "bg-blue-50 text-blue-700 border-blue-100";
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Rejected":
        return "bg-rose-50 text-rose-700 border-rose-100";
    }
  };

  const getFormattedDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMM dd, yyyy");
    } catch {
      return dateStr;
    }
  };

  // Filter requests based on role scope
  // - Students see bookings they made (student_email matching user.email)
  // - Mentors see bookings made to them (mentor's email matching user.email)
  // - Admin sees everything
  const filteredRequests = requests.filter((req) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    if (user.role === "student") {
      return req.student_email.toLowerCase() === user.email.toLowerCase();
    }
    if (user.role === "mentor") {
      return req.mentor?.email.toLowerCase() === user.email.toLowerCase();
    }
    return false;
  });

  // Check if current user can write/change status
  // - Admin can change all
  // - Mentors can change bookings addressed to them
  const canUpdateStatus = (req: BookingRequest) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    if (user.role === "mentor") {
      return req.mentor?.email.toLowerCase() === user.email.toLowerCase();
    }
    return false;
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3 text-center" role="alert">
        <p className="text-sm font-medium text-slate-600">{loadError}</p>
        <button
          type="button"
          onClick={() => {
            setIsLoading(true);
            void fetchRequests();
          }}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Booking Requests</h1>
        <p className="text-xs text-slate-500">Track and respond to 1-on-1 mentorship session schedules.</p>
      </div>

      {/* Info notice for role scoping */}
      <Card className="bg-slate-50 border-slate-200/60 rounded-2xl shadow-none">
        <CardContent className="flex items-center gap-3 p-4">
          <ShieldAlert className="h-5 w-5 text-slate-400 shrink-0" />
          <p className="text-xs text-slate-600 leading-normal">
            {user?.role === "admin" && "Administrative view active. You can monitor and overwrite all college booking requests."}
            {user?.role === "mentor" && "Mentor view active. Showing requests sent to your professional profile. Update status as you coordinate."}
            {user?.role === "student" && "Student view active. Displaying requests you've filed to alumni mentors. View response status below."}
          </p>
        </CardContent>
      </Card>

      {/* Request Table Card */}
      <Card className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-b border-slate-100">
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Student Details</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Mentor Name</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Topic & Message</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Schedule Slot</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Mode</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map((req) => (
                  <TableRow key={req.id} className="border-b border-slate-100 hover:bg-slate-50/20 transition-colors">
                    {/* Student Info */}
                    <TableCell className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-900 text-xs block">{req.student_name}</span>
                        <span className="text-4xs text-slate-400 font-semibold">{req.student_email}</span>
                      </div>
                    </TableCell>

                    {/* Mentor Info */}
                    <TableCell className="px-6 py-4 text-xs font-semibold text-slate-700">
                      {req.mentor?.name || "Alumni Mentor"}
                    </TableCell>

                    {/* Topic/Message */}
                    <TableCell className="px-6 py-4 max-w-xs">
                      <div>
                        <span className="font-bold text-slate-900 text-xs block truncate">{req.topic}</span>
                        <span className="text-4xs text-slate-500 font-medium line-clamp-2 mt-0.5">{req.message}</span>
                      </div>
                    </TableCell>

                    {/* Date/Time */}
                    <TableCell className="px-6 py-4 text-xs font-semibold text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                        <span>{getFormattedDate(req.preferred_date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 text-slate-500 text-4xs">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{req.preferred_time}</span>
                      </div>
                    </TableCell>

                    {/* Mode */}
                    <TableCell className="px-6 py-4">
                      <Badge variant="outline" className="text-slate-500 border-slate-200 text-3xs font-medium px-2 py-0.5 rounded-md">
                        {req.session_mode}
                      </Badge>
                    </TableCell>

                    {/* Status Select or Badge */}
                    <TableCell className="px-6 py-4">
                      {updatingId === req.id ? (
                        <div className="flex items-center gap-1">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-600" />
                          <span className="text-4xs font-semibold text-slate-400">Updating...</span>
                        </div>
                      ) : canUpdateStatus(req) ? (
                        <div className="w-32">
                          <Select
                            value={req.status}
                            onValueChange={(value) => {
                              if (
                                value === "Pending" ||
                                value === "Accepted" ||
                                value === "Rejected" ||
                                value === "Completed"
                              ) {
                                handleStatusChange(req.id, value);
                              }
                            }}
                          >
                            <SelectTrigger aria-label={`Status for ${req.student_name}`} className={`h-8 border text-3xs font-bold rounded-lg ${getStatusStyle(req.status)}`}>
                              <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                              <SelectItem value="Pending" className="cursor-pointer text-3xs font-bold text-amber-700">Pending</SelectItem>
                              <SelectItem value="Accepted" className="cursor-pointer text-3xs font-bold text-blue-700">Accepted</SelectItem>
                              <SelectItem value="Completed" className="cursor-pointer text-3xs font-bold text-emerald-700">Completed</SelectItem>
                              <SelectItem value="Rejected" className="cursor-pointer text-3xs font-bold text-rose-700">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      ) : (
                        <Badge variant="secondary" className={`font-bold border text-3xs px-2.5 py-0.5 rounded-md ${getStatusStyle(req.status)}`}>
                          {req.status}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-36 text-center text-slate-400 text-sm">
                    No booking requests mapped to this profile scope.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
