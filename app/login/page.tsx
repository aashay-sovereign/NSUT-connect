"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { loginSchema, LoginFormData } from "@/lib/validations";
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
import { GraduationCap, Loader2, ShieldCheck, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoRole, setDemoRole] = useState<"student" | "mentor" | "admin">("student");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    try {
      // Mock login utilizing selected demo role
      await login(data.email, demoRole);
      toast.success(`Logged in successfully as ${demoRole}!`);
      router.push("/dashboard/overview");
    } catch (e) {
      console.error(e);
      toast.error("Failed to login. Please check details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const autofillDemo = (role: "student" | "mentor" | "admin") => {
    setDemoRole(role);
    toast.info(`Selected ${role} demo credentials. Click submit to log in.`);
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-150">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-500">
            Log in to manage bookings and discussions.
          </p>
        </div>

        <Card className="rounded-2xl border-slate-200 bg-white shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold">Log In</CardTitle>
            <CardDescription className="text-xs">
              Provide credentials or select a quick demo role below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Quick Demo selection */}
            <div className="space-y-2">
              <Label className="text-2xs font-bold text-slate-400 uppercase tracking-wider">Demo Account Profiles</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => autofillDemo("student")}
                  className={`h-8 border-slate-200 text-xs rounded-lg ${demoRole === "student" ? "bg-indigo-50 border-indigo-200 text-indigo-700" : ""}`}
                >
                  Student
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => autofillDemo("mentor")}
                  className={`h-8 border-slate-200 text-xs rounded-lg ${demoRole === "mentor" ? "bg-indigo-50 border-indigo-200 text-indigo-700" : ""}`}
                >
                  Mentor
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => autofillDemo("admin")}
                  className={`h-8 border-slate-200 text-xs rounded-lg ${demoRole === "admin" ? "bg-indigo-50 border-indigo-200 text-indigo-700" : ""}`}
                >
                  Admin
                </Button>
              </div>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-3 text-3xs font-semibold text-slate-400 uppercase tracking-widest bg-white">OR</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                    autoComplete="current-password"
                    placeholder="••••••••"
                    {...register("password")}
                    className="pl-9 h-10 border-slate-200 focus-visible:ring-indigo-500 rounded-xl"
                  />
                </div>
                {errors.password && (
                  <p className="text-xs text-rose-500 font-semibold">{errors.password.message}</p>
                )}
              </div>

              {/* Demo Role Selection Dropdown */}
              <div className="space-y-1.5">
                <Label htmlFor="login_role" className="text-xs font-semibold text-slate-700">Select Login Role</Label>
                <Select
                  value={demoRole}
                  onValueChange={(value) => {
                    if (value === "student" || value === "mentor" || value === "admin") {
                      setDemoRole(value);
                    }
                  }}
                >
                  <SelectTrigger id="login_role" className="h-10 border-slate-200 focus:ring-indigo-500 rounded-xl">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="student" className="cursor-pointer">Student</SelectItem>
                    <SelectItem value="mentor" className="cursor-pointer">Alumni Mentor</SelectItem>
                    <SelectItem value="admin" className="cursor-pointer">Admin</SelectItem>
                  </SelectContent>
                </Select>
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
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      <span>Log In</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t border-slate-100 bg-slate-50/50 rounded-b-2xl py-4">
            <p className="text-xs text-slate-500">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
                Sign up
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
