"use client";

import { useState } from "react";
import { AlertCircle, CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { submitTestBookingAction } from "@/app/actions/testBooking";
import { BOOKABLE_TESTS } from "@/lib/student/tests";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-brand-navy focus:outline-none bg-white";
const labelClass = "block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1";

interface Props {
  kind: "registration" | "mock";
  defaults?: { name?: string; email?: string; phone?: string | null };
}

export default function TestBookingForm({ kind, defaults }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const noun = kind === "registration" ? "test registration" : "mock test booking";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const result = await submitTestBookingAction(new FormData(e.currentTarget));
    setLoading(false);
    if (result.success) setSubmitted(true);
    else setError(result.error);
  }

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-emerald-900">Request Received!</h3>
        <p className="text-xs text-emerald-700 max-w-md mx-auto leading-relaxed">
          Thank you. Our team will call you to confirm your {noun}, the date, and the fee.
        </p>
        <button onClick={() => setSubmitted(false)} className="text-xs font-bold text-emerald-800 hover:underline pt-2">
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <input type="hidden" name="kind" value={kind} />
      {error && (
        <div className="flex items-center space-x-2 bg-red-50 text-brand-red p-3 rounded-lg text-xs font-medium border border-red-100">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="test">Test *</label>
          <select id="test" name="test" required className={inputClass}>
            {BOOKABLE_TESTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="preferredDate">Preferred Date *</label>
          <input id="preferredDate" name="preferredDate" type="date" required min={today} className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="name">Full Name *</label>
          <input id="name" name="name" type="text" required defaultValue={defaults?.name} placeholder="e.g. Aashish Sharma" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" required defaultValue={defaults?.email} placeholder="e.g. aashish@gmail.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="phone">Phone / WhatsApp *</label>
        <input id="phone" name="phone" type="tel" required defaultValue={defaults?.phone ?? undefined} placeholder="+977 98XXXXXXXX" className={inputClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder={kind === "registration" ? "Test format (computer / paper), city, passport name, any questions..." : "Preferred time of day, your current level or target score..."}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red-600 disabled:opacity-70 text-white font-bold py-3.5 rounded-xl transition shadow-md text-xs tracking-wide"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarCheck className="w-4 h-4" />}
        <span>{kind === "registration" ? "Request Test Registration" : "Book My Mock Test"}</span>
      </button>
      <p className="text-center text-[11px] text-slate-500">
        Online payment is coming soon. For now, our team confirms your booking and fee by phone.
      </p>
    </form>
  );
}
