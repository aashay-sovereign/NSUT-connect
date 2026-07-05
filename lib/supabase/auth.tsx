"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Profile } from "@/types";

interface AuthContextType {
  user: Profile | null;
  isLoading: boolean;
  login: (email: string, role: Profile["role"]) => Promise<Profile>;
  signup: (fullName: string, email: string, role: Profile["role"]) => Promise<Profile>;
  logout: () => Promise<void>;
  switchRole: (role: Profile["role"]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to set cookie
const setCookie = (name: string, value: string, days = 7) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires}; SameSite=Lax`;
};

// Helper to get cookie
const getCookie = (name: string) => {
  return document.cookie.split("; ").reduce((r, v) => {
    const parts = v.split("=");
    return parts[0] === name ? decodeURIComponent(parts[1]) : r;
  }, "");
};

// Helper to delete cookie
const deleteCookie = (name: string) => {
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    queueMicrotask(() => {
      if (isCancelled) return;

      const savedUser = getCookie("mock_user");
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (error) {
          console.error("Failed to parse mock user cookie", error);
        }
      } else {
        // Default initial mock user for frictionless experience
        const defaultUser: Profile = {
          id: "u_student",
          full_name: "John Doe (Demo)",
          email: "john.doe@nsut.ac.in",
          role: "student",
          created_at: new Date().toISOString(),
        };
        setUser(defaultUser);
        setCookie("mock_user", JSON.stringify(defaultUser));
      }
      setIsLoading(false);
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  const login = async (email: string, role: Profile["role"]): Promise<Profile> => {
    setIsLoading(true);
    // Determine a friendly name
    let name = "Demo Student";
    if (role === "mentor") name = "Aarav Sharma (Demo Mentor)";
    if (role === "admin") name = "System Administrator";

    const loggedInUser: Profile = {
      id: `u_${role}`,
      full_name: name,
      email: email,
      role: role,
      created_at: new Date().toISOString(),
    };

    setUser(loggedInUser);
    setCookie("mock_user", JSON.stringify(loggedInUser));
    setIsLoading(false);
    return loggedInUser;
  };

  const signup = async (fullName: string, email: string, role: Profile["role"]): Promise<Profile> => {
    setIsLoading(true);
    const newUser: Profile = {
      id: `u_${Date.now()}`,
      full_name: fullName,
      email: email,
      role: role,
      created_at: new Date().toISOString(),
    };
    setUser(newUser);
    setCookie("mock_user", JSON.stringify(newUser));
    setIsLoading(false);
    return newUser;
  };

  const logout = async () => {
    setIsLoading(true);
    setUser(null);
    deleteCookie("mock_user");
    setIsLoading(false);
  };

  const switchRole = (newRole: Profile["role"]) => {
    if (!user) return;
    
    let name = user.full_name;
    if (newRole === "admin") name = "Admin User";
    else if (newRole === "mentor") name = "Demo Alumni Mentor";
    else if (newRole === "student") name = "Demo Student";

    const updatedUser: Profile = {
      ...user,
      full_name: name,
      role: newRole,
    };
    setUser(updatedUser);
    setCookie("mock_user", JSON.stringify(updatedUser));
    
    // Hard refresh so that Server Components re-render with the new cookie role!
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
