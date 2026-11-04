"use client";

import React, { createContext, useContext, useState } from "react";
import { UserProfile } from "@/types";

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  loginWithDemo: () => void;
  signup: (name: string, email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updatedData: Partial<UserProfile>) => void;
  isLoading: boolean;
}

const DEMO_USER: UserProfile = {
  id: "usr-kanak-881",
  name: "Maharani Ananya Roy",
  email: "ananya.roy@kanak.com",
  phone: "+91 98201 44552",
  memberTier: "Solitaire Club",
  joinedDate: "October 2024",
  savedAddresses: [
    {
      id: "addr-1",
      type: "Home",
      addressLine: "Apartment 14B, The Imperial Towers, Tardeo",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400034",
      isDefault: true,
    },
    {
      id: "addr-2",
      type: "Work",
      addressLine: "Executive Suite 702, Maker Chambers V, Nariman Point",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400021",
      isDefault: false,
    },
  ],
  orders: [
    {
      id: "ORD-KNK-9482",
      date: "February 14, 2026",
      status: "Delivered",
      totalAmount: 204900,
      itemsCount: 1,
      items: ["Celeste Diamond Pendant (18K Gold)"],
    },
    {
      id: "ORD-KNK-8921",
      date: "November 28, 2025",
      status: "Delivered",
      totalAmount: 112500,
      itemsCount: 1,
      items: ["Pearl Drop Earrings"],
    },
  ],
};

const AUTH_STORAGE_KEY = "kanak_auth_user_v1";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    // Simulate real auth network call with credential verification
    if (password && password.length < 6) {
      setIsLoading(false);
      return { success: false, error: "Password must be at least 6 characters." };
    }
    await new Promise((res) => setTimeout(res, 500));

    if (!email || !email.includes("@")) {
      setIsLoading(false);
      return { success: false, error: "Please enter a valid email address." };
    }

    const authenticatedUser: UserProfile = {
      id: "usr-" + Math.random().toString(36).substring(2, 9),
      name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      email: email.toLowerCase(),
      memberTier: "Gold",
      joinedDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      savedAddresses: [
        {
          id: "addr-" + Date.now(),
          type: "Home",
          addressLine: "B-42, Gulmohar Enclave",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110049",
          isDefault: true,
        },
      ],
      orders: [],
    };

    setUser(authenticatedUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authenticatedUser));
    } catch {
      // ignore
    }
    setIsLoading(false);
    return { success: true };
  };

  const loginWithDemo = () => {
    setUser(DEMO_USER);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(DEMO_USER));
    } catch {
      // ignore
    }
  };

  const signup = async (name: string, email: string, password?: string) => {
    setIsLoading(true);
    if (password && password.length < 6) {
      setIsLoading(false);
      return { success: false, error: "Password must be at least 6 characters." };
    }
    await new Promise((res) => setTimeout(res, 600));

    if (!name || name.trim().length < 2) {
      setIsLoading(false);
      return { success: false, error: "Please provide your full name." };
    }
    if (!email || !email.includes("@")) {
      setIsLoading(false);
      return { success: false, error: "Please provide a valid email address." };
    }

    const newUser: UserProfile = {
      id: "usr-" + Math.random().toString(36).substring(2, 9),
      name: name.trim(),
      email: email.toLowerCase(),
      memberTier: "Gold",
      joinedDate: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      savedAddresses: [],
      orders: [],
    };

    setUser(newUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      // ignore
    }
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const updateProfile = (updatedData: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updatedData };
    setUser(updated);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        loginWithDemo,
        signup,
        logout,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
