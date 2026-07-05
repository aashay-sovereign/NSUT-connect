"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { signupSchema, SignupFormData } from "@/lib/validations";
import { useAuth } from "@/lib/supabase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GraduationCap, Loader2, UserPlus, Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      role: "student",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);
    try {
      await signup(data.full_name, data.email, data.role);
      toast.success("Account created successfully!");
      router.push("/dashboard/overview");
    } catch (e) {
      console.error(e);
      toast.error("Failed to sign up. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-150">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-900 tracking-tight">Create an account</h2>
          <p className="mt-1 text-sm text-slate-500">
            Join the NSUT Alumni Mentorship Platform.
          </p>
        </div>

        <Card className="rounded-2xl border-slate-200 bg-white shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold">Sign Up</CardTitle>
            <CardDescription className="text-xs">
              Fill in details below to register on NSUT Connect.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <Label htmlFor="full_name" className="text-xs font-semibold text-slate-700">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="full_name"
                    autoComplete="name"
                    placeholder="John Doe"
                    {...register("full_name")}
                    className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
                  />
                </div>
                {errors.full_name && (
                  <p className="text-xs text-rose-500 font-semibold">{errors.full_name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="name@nsut.ac.in"
                    {...register("email")}
                    className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-rose-500 font-semibold">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-semibold text-slate-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    {...register("password")}
                    className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
                  />
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-500 font-semibold">{errors.password.message}</p>
                )}
              </div>

              {/* Role Selection */}
              <div className="space-y-1.5">
                <Label htmlFor="role" className="text-xs font-semibold text-slate-700">I am joining as a:</Label>
                <Select
                  onValueChange={(value) => {
                    if (value === "student" || value === "mentor" || value === "admin") {
                      setValue("role", value);
                    }
                  }}
                  defaultValue="student"
                >
                  <SelectTrigger id="role" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="student" className="cursor-pointer">Student</SelectItem>
                    <SelectItem value="mentor" className="cursor-pointer">Alumni Mentor</SelectItem>
                    <SelectItem value="admin" className="cursor-pointer">Admin Coordinator</SelectItem>
                  </SelectContent>
                </Select>
                {errors.role && (
                  <p className="text-xs text-rose-500 font-semibold">{errors.role.message}</p>
                )}
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-10 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>Create Account</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t border-slate-100 bg-slate-50/50 rounded-b-2xl py-4">
            <p className="text-xs text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
                Log in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
