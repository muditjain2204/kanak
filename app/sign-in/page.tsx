"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Crown, Sparkles, Lock, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function SignInPage() {
  const router = useRouter();
  const { login, loginWithDemo, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  if (isAuthenticated) {
    router.push("/account");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      router.push("/account");
    } else {
      setError(res.error || "Authentication failed.");
    }
  };

  const handleDemoLogin = () => {
    loginWithDemo();
    router.push("/account");
  };

  return (
    <div className="bg-[#FAF7F2] py-16 sm:py-24 min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 border border-[#DFCEB8] shadow-lg space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center text-[#B88D44]">
            <Crown className="w-7 h-7" />
          </div>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#9E7335] font-semibold block">
            Maison KANAK
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
            Sign In to Your Account
          </h1>
          <p className="text-xs text-[#7A7067]">
            Access your order history, personal jewel wishlists, and bespoke atelier appointments.
          </p>
        </div>

        {/* Demo Login Quick Button */}
        <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#DFCEB8] text-center space-y-2">
          <div className="flex items-center justify-center space-x-1.5 text-xs text-[#8A6738] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VIP Evaluation Account</span>
          </div>
          <p className="text-[11px] text-[#7A7067]">
            Experience KANAK as a Solitaire Club member with active order history.
          </p>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2 bg-[#2A2420] hover:bg-[#8A6738] text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            One-Click VIP Sign In
          </button>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#E8DEC8] w-full" />
          <span className="bg-white px-3 text-[11px] uppercase tracking-widest text-[#9E948A] absolute">
            or sign in with credentials
          </span>
        </div>

        {error && (
          <div className="p-3 text-xs bg-[#FDF2F2] border border-[#F8B4B4] text-[#9B1C1C] rounded-lg">
            {error}
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-[#1C1917] uppercase tracking-wider block font-sans">
                Password
              </label>
              <span className="text-[10px] text-[#8A6738] hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9E948A] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#D8C7B0] rounded-lg focus:outline-none focus:border-[#8A6738] font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#8A6738] hover:bg-[#72532A] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-60"
          >
            <span>{loading ? "Authenticating..." : "Sign In to KANAK"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2 text-xs text-[#7A7067]">
          <span>Don&apos;t have a KANAK account yet? </span>
          <Link href="/sign-up" className="text-[#8A6738] font-semibold hover:underline">
            Register as a Client
          </Link>
        </div>
      </div>
    </div>
  );
}
