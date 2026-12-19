import Link from "next/link";
import {
  ArrowRight,
  Eye,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Target,
} from "lucide-react";
import { getAllTeamMembers } from "@/lib/modules/team/service";
import { MeetCounselors, TalkToCounselor, WhyChooseUs } from "@/components/home/HomeSections";
import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Who we are, our mission and the counselors behind Global Guidelines Consultancy and Visa Services in Putalisadak, Kathmandu.",
  path: "/about",
});

const QUICK_FACTS = [
  { icon: MapPin, label: "Head office", value: "Brihaspati Sadan (3rd Floor), Putalisadak / Bagbazar, Kathmandu" },
  { icon: Globe2, label: "Destinations", value: "USA, United Kingdom, Australia, New Zealand, Canada and Europe" },
  { icon: GraduationCap, label: "Services", value: "Counselling, admissions, visa documentation and IELTS, PTE, TOEFL, SAT & GRE preparation" },
  { icon: Phone, label: "Call us", value: "01-4525327 · +977-970-2709933" },
];

const VALUES = [
  { icon: ShieldCheck, title: "Honest Advice", desc: "We tell you what your profile really supports, including the gaps, and how to fix them." },
  { icon: HeartHandshake, title: "Student First", desc: "Course, university and country are chosen around your goals and your family's budget." },
  { icon: FileCheck2, title: "Careful Documentation", desc: "Every file is checked line by line before it reaches a university or an embassy." },
  { icon: Plane, title: "With You After the Visa", desc: "Pre-departure briefings on travel, arrival and student life before you fly." },
];

export default async function AboutPage() {
  const team = await getAllTeamMembers().catch(() => []);

  return (
    <div className="bg-slate-50 pb-12 lg:pb-20 space-y-10 md:space-y-12 lg:space-y-20">
      {/* Intro */}
      <section className="bg-[#0F2C59] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 lg:py-20 text-center space-y-5">
          <span className="inline-block text-brand-red font-bold text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full">
            About Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto">
            Guiding Nepali Students to the World&apos;s Universities
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Global Guidelines Consultancy and Visa Services Pvt. Ltd. is a government-registered education
            consultancy in Putalisadak, Kathmandu. One team helps you choose the right course, get admitted,
            prepare for your English test and file your student visa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-600 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md transition"
            >
              Book Free Counselling <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/team"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-6 py-3 rounded-xl text-xs transition"
            >
              Meet Our Counselors
            </Link>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section id="who-we-are" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0F2C59]">Who We Are</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Studying abroad is one of the biggest decisions a family makes. We started Global Guidelines so that
              students in Nepal could get clear, honest guidance from people who know each step, from the first
              counselling session to the day they fly.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our counselors assess your academic profile, shortlist universities that fit your goals and budget,
              prepare your application and visa file, and coach you for the embassy interview. Test preparation and
              mock exams happen in our own Putalisadak office, so nothing is handed off to someone you have never met.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
            {QUICK_FACTS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-brand-red flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</div>
                  <div className="text-sm font-semibold text-slate-800 leading-snug mt-0.5">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, vision and values */}
      <section id="mission" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-3">
            <Target className="w-8 h-8 text-brand-red" />
            <h2 className="text-xl font-black text-[#0F2C59]">Our Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To give every student honest, well-informed guidance and a complete, accurate application, so they can
              study at the right university abroad with confidence.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm space-y-3">
            <Eye className="w-8 h-8 text-brand-red" />
            <h2 className="text-xl font-black text-[#0F2C59]">Our Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To be the consultancy Nepali families trust first for studying abroad, known for honest advice, careful
              work and students who do well after they arrive.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-2">
              <Icon className="w-6 h-6 text-[#0F2C59]" />
              <h3 className="text-sm font-bold text-slate-900">{title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <WhyChooseUs />
      <MeetCounselors members={team} />
      <TalkToCounselor />
    </div>
  );
}
