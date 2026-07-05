"use client";

import React, { useState, useEffect } from "react";
import { getMentors } from "@/lib/supabase/data";
import { deleteMentorAction } from "@/app/actions/mentors";
import { useAuth } from "@/lib/supabase/auth";
import { Mentor } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { MentorForm } from "@/components/dashboard/mentor-form";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  AlertTriangle,
  Loader2,
  ShieldX,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardMentorsPage() {
  const { user } = useAuth();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [activeMentor, setActiveMentor] = useState<Mentor | null>(null);
  
  // Delete confirm dialog state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [mentorToDelete, setMentorToDelete] = useState<Mentor | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchMentors = async () => {
    try {
      const data = await getMentors();
      setMentors(data);
      setLoadError(null);
    } catch (error) {
      console.error(error);
      setLoadError("Mentor profiles could not be loaded. Please try again.");
      toast.error("Failed to load mentors list");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    void getMentors()
      .then((data) => {
        if (isCancelled) return;
        setMentors(data);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (isCancelled) return;
        console.error(error);
        setLoadError("Mentor profiles could not be loaded. Please try again.");
        toast.error("Failed to load mentors list");
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleEdit = (mentor: Mentor) => {
    setActiveMentor(mentor);
    setFormOpen(true);
  };

  const handleCreate = () => {
    setActiveMentor(null);
    setFormOpen(true);
  };

  const confirmDelete = (mentor: Mentor) => {
    setMentorToDelete(mentor);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!mentorToDelete) return;
    setIsDeleting(true);
    try {
      const res = await deleteMentorAction(mentorToDelete.id);
      if (res.success) {
        toast.success("Mentor profile deleted successfully!");
        setDeleteOpen(false);
        setMentorToDelete(null);
        fetchMentors();
      } else {
        toast.error(res.error || "Failed to delete mentor profile");
      }
    } catch (e) {
      console.error(e);
      toast.error("An error occurred while deleting.");
    } finally {
      setIsDeleting(false);
    }
  };

  const getAvailabilityColor = (status: Mentor["availability"]) => {
    switch (status) {
      case "Available":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Limited":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Not Available":
        return "bg-rose-50 text-rose-700 border-rose-100";
    }
  };

  // Check write permission
  const canManage = user?.role === "admin" || user?.role === "mentor";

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
        <Button
          variant="outline"
          onClick={() => {
            setIsLoading(true);
            void fetchMentors();
          }}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Manage Mentors</h1>
          <p className="text-xs text-slate-500">View, add, edit, or delete mentor directory records.</p>
        </div>
        {canManage && (
          <Button onClick={handleCreate} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl h-10 shadow-md gap-2 shrink-0">
            <Plus className="h-4 w-4" />
            <span>Add Mentor Profile</span>
          </Button>
        )}
      </div>

      {/* RLS Permission Warning Banner */}
      {!canManage && (
        <Card className="bg-amber-50/50 border-amber-100 rounded-2xl">
          <CardContent className="flex items-center gap-3 p-4">
            <ShieldX className="h-5 w-5 text-amber-500 shrink-0" />
            <p className="text-xs text-amber-800 leading-normal">
              <strong>View Only Mode:</strong> You are logged in as a <strong>Student</strong>. Only alumni coordinates, mentors, and administrators can register, edit, or remove profile records. Switch roles in the topbar to test edit access.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Mentors Table Card */}
      <Card className="rounded-2xl border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="border-b border-slate-100">
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Name & Title</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Domain</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Company</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Experience</TableHead>
                <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6">Availability</TableHead>
                {canManage && (
                  <TableHead className="text-3xs font-bold uppercase tracking-wider text-slate-400 h-10 px-6 text-right">Actions</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {mentors.length > 0 ? (
                mentors.map((mentor) => (
                  <TableRow key={mentor.id} className="border-b border-slate-100 hover:bg-slate-50/20 transition-colors">
                    <TableCell className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-900 text-xs block">{mentor.name}</span>
                        <span className="text-4xs text-slate-400 font-semibold">{mentor.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-xs font-semibold text-indigo-700">
                      {mentor.domain}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-xs text-slate-600 font-medium">
                      <div>
                        <span>{mentor.company}</span>
                        <span className="text-4xs text-slate-400 block font-normal">{mentor.role_title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-xs text-slate-700 font-semibold">
                      {mentor.experience_years} Years
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <Badge variant="secondary" className={`font-semibold border text-3xs px-2.5 py-0.5 rounded-full ${getAvailabilityColor(mentor.availability)}`}>
                        {mentor.availability}
                      </Badge>
                    </TableCell>
                    {canManage && (
                      <TableCell className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            aria-label={`Edit ${mentor.name}`}
                            onClick={() => handleEdit(mentor)}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-lg"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            aria-label={`Delete ${mentor.name}`}
                            onClick={() => confirmDelete(mentor)}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={canManage ? 6 : 5} className="h-36 text-center text-slate-400 text-sm">
                    No mentor profiles registered yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Add / Edit Mentor Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-xl sm:rounded-2xl p-6 bg-white overflow-y-auto max-h-[90vh]">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-lg font-bold text-slate-900">
              {activeMentor ? "Edit Mentor Profile" : "Register New Alumni Mentor"}
            </DialogTitle>
          </DialogHeader>
          <MentorForm
            mentor={activeMentor}
            onSuccess={() => {
              setFormOpen(false);
              fetchMentors();
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-md sm:rounded-2xl p-6 bg-white">
          <DialogHeader className="mb-2">
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
              <span>Confirm Profile Deletion</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-1">
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete the mentor profile for <strong className="text-slate-800">{mentorToDelete?.name}</strong>? This action will permanently remove their records, listed tagging, and cancel all booking requests. This cannot be undone.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="ghost"
                onClick={() => setDeleteOpen(false)}
                className="rounded-xl font-semibold border-none"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl px-5 h-10 shadow-md gap-2"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Delete Profile</span>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
