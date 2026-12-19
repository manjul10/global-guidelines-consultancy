import { redirect } from "next/navigation";
import StudentAuthForm from "@/components/student/StudentAuthForm";
import { getCurrentStudent } from "@/lib/student/session";
import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "Create Student Account",
  description:
    "Create a free Global Guidelines student account.",
  path: "/student/signup",
  noIndex: true,
});
export const dynamic = "force-dynamic";

export default async function StudentSignupPage() {
  if (await getCurrentStudent()) redirect("/student/account");
  return (
    <div className="py-10 md:py-12 lg:py-16 bg-slate-50">
      <div className="max-w-md mx-auto px-4 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-brand-red font-bold text-xs uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">Student Portal</span>
          <h1 className="text-3xl font-black text-brand-navy tracking-tight">Create Your Free Account</h1>
          <p className="text-xs text-slate-600">Keep all your counselling, test bookings and documents in one place.</p>
        </div>
        <StudentAuthForm mode="signup" />
      </div>
    </div>
  );
}
