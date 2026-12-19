import TestBookingForm from "@/components/public/TestBookingForm";
import { getCurrentStudent } from "@/lib/student/session";
import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "IELTS, PTE, TOEFL, SAT & GRE Registration",
  description:
    "Request your IELTS, PTE, TOEFL, SAT or GRE test booking through Global Guidelines in Putalisadak, Kathmandu.",
  path: "/test-registration",
});
export const dynamic = "force-dynamic";

export default async function Page() {
  const student = await getCurrentStudent();
  return (
    <div className="py-10 md:py-12 lg:py-16 bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-brand-red font-bold text-xs uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">Test Registration</span>
          <h1 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">Register for IELTS, PTE, TOEFL, SAT or GRE</h1>
          <p className="text-xs text-slate-600 leading-relaxed">Tell us which test and when. We book your official test seat and confirm the date and fee with you by phone.</p>
        </div>
        <TestBookingForm kind="registration" defaults={student ? { name: student.name, email: student.email, phone: student.phone } : undefined} />
      </div>
    </div>
  );
}
