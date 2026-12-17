import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarCheck, ClipboardList, CreditCard, FileUp, LogOut, MessageSquare, Route } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { getCurrentStudent } from "@/lib/student/session";
import { logoutStudentAction } from "@/app/actions/student";
import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "My Account",
  description: "Your Global Guidelines student account.",
  path: "/student/account",
  noIndex: true,
});
export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, { text: string; className: string }> = {
  NEW: { text: "Received", className: "bg-amber-50 text-amber-700 border-amber-200" },
  CONTACTED: { text: "Counselor contacted", className: "bg-blue-50 text-brand-navy border-blue-200" },
  QUALIFIED: { text: "In progress", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  ARCHIVED: { text: "Closed", className: "bg-slate-100 text-slate-600 border-slate-200" },
};

const ACTIONS = [
  { href: "/contact", label: "Book Counselling", icon: MessageSquare },
  { href: "/test-registration", label: "Register for a Test", icon: ClipboardList },
  { href: "/mock-test", label: "Book a Mock Test", icon: CalendarCheck },
  { href: "/upload", label: "Upload Documents", icon: FileUp },
];

export default async function StudentAccountPage() {
  const student = await getCurrentStudent();
  if (!student) redirect("/student/login");

  const requests = await prisma.inquiry.findMany({
    where: { studentId: student.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, serviceOfInterest: true, status: true, createdAt: true, company: true },
  });

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-brand-red font-bold text-xs uppercase tracking-widest">Student Portal</span>
            <h1 className="text-3xl font-black text-brand-navy tracking-tight">Namaste, {student.name.split(" ")[0]}</h1>
            <p className="text-xs text-slate-600">{student.email}{student.phone ? ` · ${student.phone}` : ""}</p>
          </div>
          <form action={logoutStudentAction}>
            <button className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-brand-red border border-slate-300 bg-white px-4 py-2 rounded-xl transition">
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ACTIONS.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center space-x-3 bg-white border border-slate-200 rounded-2xl p-4 hover:border-brand-red hover:shadow-sm transition">
              <Icon className="w-5 h-5 text-brand-red flex-shrink-0" />
              <span className="text-xs font-bold text-brand-navy">{label}</span>
            </Link>
          ))}
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-black text-brand-navy">My Requests</h2>
          {requests.length === 0 ? (
            <p className="text-xs text-slate-500">
              Nothing yet. Requests you make while logged in (counselling, test registration, mock tests, document uploads) appear here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {requests.map((r) => {
                const status = STATUS_LABEL[r.status] ?? STATUS_LABEL.NEW;
                return (
                  <li key={r.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-slate-900">{r.serviceOfInterest || "General enquiry"}</div>
                      <div className="text-[11px] text-slate-500">
                        {r.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                        {r.company?.startsWith("GG-DOC-") ? ` · Ref ${r.company}` : ""}
                      </div>
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border whitespace-nowrap ${status.className}`}>{status.text}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Route, title: "Application Tracking", body: "Follow each university application and visa step live." },
            { icon: CreditCard, title: "Online Payments", body: "Pay test and service fees securely online." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-start space-x-3 bg-white/60 border border-dashed border-slate-300 rounded-2xl p-5">
              <Icon className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700">{title}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Coming soon</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{body}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
