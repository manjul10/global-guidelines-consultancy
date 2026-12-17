"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, LogIn, UserPlus } from "lucide-react";
import { loginStudentAction, signupStudentAction } from "@/app/actions/student";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-navy focus:outline-none";
const labelClass = "block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1";

export default function StudentAuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = isSignup ? await signupStudentAction(formData) : await loginStudentAction(formData);
    if (result.success) {
      router.push("/student/account");
      router.refresh();
    } else {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      {error && (
        <div className="flex items-center space-x-2 bg-red-50 text-brand-red p-3 rounded-lg text-xs font-medium border border-red-100">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isSignup && (
        <div>
          <label className={labelClass} htmlFor="name">Full Name *</label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="e.g. Aashish Sharma" className={inputClass} />
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="email">Email Address *</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="e.g. aashish@gmail.com" className={inputClass} />
      </div>

      {isSignup && (
        <div>
          <label className={labelClass} htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+977 98XXXXXXXX" className={inputClass} />
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="password">Password *</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={isSignup ? 8 : undefined}
          autoComplete={isSignup ? "new-password" : "current-password"}
          placeholder={isSignup ? "At least 8 characters" : "Your password"}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red-600 disabled:opacity-70 text-white font-bold py-3.5 rounded-xl transition shadow-md text-xs tracking-wide"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : isSignup ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
        <span>{isSignup ? "Create My Student Account" : "Log In"}</span>
      </button>

      <p className="text-center text-xs text-slate-500">
        {isSignup ? (
          <>Already have an account? <Link href="/student/login" className="font-bold text-brand-navy hover:underline">Log in</Link></>
        ) : (
          <>New here? <Link href="/student/signup" className="font-bold text-brand-navy hover:underline">Create a free account</Link></>
        )}
      </p>
    </form>
  );
}
