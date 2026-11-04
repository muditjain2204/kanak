"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Crown, Lock, Mail, User, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function SignUpPage() {
  const router = useRouter();
  const { signup, isAuthenticated } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    router.push("/account");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await signup(name, email, password);
    setLoading(false);

    if (res.success) {
      router.push("/account");
    } else {
      setError(res.error || "Failed to create account.");
    }
  };

  return (
    <div className="bg-[#FAF7F2] py-16 sm:py-24 min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 border border-[#DFCEB8] shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center text-[#B88D44]">
            <Crown className="w-7 h-7" />
          </div>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9E7335] font-semibold block">
            Become a Patron
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
            Create Your Account
          </h1>
          <p className="text-xs text-[#7A7067]">
            Register to join the KANAK Solitaire Circle and enjoy private jewellery previews.
          </p>
        </div>

        {error && (
          <div className="p-3 text-xs bg-[#FDF2F2] border border-[#F8B4B4] text-[#9B1C1C] rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#9E948A] absolute left-3 top-3" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maharani Gayatri Devi"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738] font-sans"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9E948A] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738] font-sans"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9E948A] absolute left-3 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738] font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-60"
          >
            <span>{loading ? "Creating Profile..." : "Register Account"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-[#7A7067]">
          <span>Already registered? </span>
          <Link href="/sign-in" className="text-[#8A6738] font-semibold hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
