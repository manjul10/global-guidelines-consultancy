import TestBookingForm from "@/components/public/TestBookingForm";
import { getCurrentStudent } from "@/lib/student/session";
import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "IELTS & PTE Mock Test in Kathmandu",
  description:
    "Book a full computer-based IELTS or PTE mock test at our Putalisadak lab and get feedback on your score before the real exam.",
  path: "/mock-test",
});
export const dynamic = "force-dynamic";

export default async function Page() {
  const student = await getCurrentStudent();
  return (
    <div className="py-10 md:py-12 lg:py-16 bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-brand-red font-bold text-xs uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">Book a Mock Test</span>
          <h1 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">Book a Full Mock Test</h1>
          <p className="text-xs text-slate-600 leading-relaxed">Sit a timed, exam-style mock test at our Putalisadak office and get your estimated score and feedback from our trainers.</p>
        </div>
        <TestBookingForm kind="mock" defaults={student ? { name: student.name, email: student.email, phone: student.phone } : undefined} />
      </div>
    </div>
  );
}
