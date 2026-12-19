import Link from "next/link";
import Image from "next/image";
import type { Article, CelebrationMoment, IntakeTrack, TeamMember } from "@prisma/client";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  Globe2,
  Laptop,
  MessageCircle,
  MessageSquare,
  Phone,
  Plane,
  Users,
} from "lucide-react";

const HOTLINE = "+9779702709933";

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
      <h2 className="text-2xl sm:text-3xl font-black text-[#0F2C59]">{title}</h2>
      <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>
    </div>
  );
}

const STATUS_STYLES: Record<string, string> = {
  "brand-red": "bg-red-50 text-brand-red border-red-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  "brand-navy": "bg-blue-50 text-[#0F2C59] border-blue-100",
  gold: "bg-amber-50 text-amber-700 border-amber-100",
};

export function UpcomingIntakes({ tracks }: { tracks: IntakeTrack[] }) {
  if (!tracks.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-black uppercase tracking-wider text-[#0F2C59]">Upcoming Intakes</h2>
        <Link href="/contact" className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1">
          Check eligibility <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {tracks.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs flex items-start gap-3">
            <span className="text-2xl leading-none">{t.flag}</span>
            <div className="min-w-0 space-y-1.5">
              <div className="text-xs font-bold text-slate-900">{t.country}</div>
              <div className="text-[11px] text-slate-500 leading-snug">{t.intake}</div>
              <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${STATUS_STYLES[t.statusColor] ?? STATUS_STYLES["brand-navy"]}`}>
                {t.statusTag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const SERVICES = [
  { icon: Globe2, title: "Study Abroad", desc: "University selection, admissions and visa filing for USA, UK, Australia, New Zealand, Canada and Europe.", href: "/study-abroad" },
  { icon: BookOpen, title: "Test Preparation", desc: "IELTS and PTE classes with expert trainers at our Putalisadak office.", href: "/services/test-preparation-ielts-pte" },
  { icon: ClipboardList, title: "Test Registration", desc: "We book your official IELTS, PTE, TOEFL, SAT or GRE test seat.", href: "/test-registration" },
  { icon: CalendarCheck, title: "Mock Test", desc: "Timed, exam-style mock tests with score feedback before the real exam.", href: "/mock-test" },
];

export function OurServices() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Everything You Need, Under One Roof" subtitle="From your first English test to your visa stamp, one team guides every step." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {SERVICES.map(({ icon: Icon, title, desc, href }) => (
          <Link
            key={title}
            href={href}
            className="group bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-brand-red/40 transition flex flex-col"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-red-50 text-brand-red flex items-center justify-center mb-3 sm:mb-4">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black text-[#0F2C59] mb-1.5">{title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed flex-1">{desc}</p>
            <span className="mt-4 text-xs font-bold text-brand-red inline-flex items-center gap-1">
              Learn more <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const REASONS = [
  { icon: BadgeCheck, title: "Government Registered", desc: "A registered, government-approved consultancy you can verify." },
  { icon: Users, title: "Free First Counselling", desc: "Honest profile assessment before you spend anything." },
  { icon: FileCheck2, title: "Visa Documentation Experts", desc: "Financial audits and mock embassy interviews for every file." },
  { icon: Laptop, title: "Computer-Based Mock Lab", desc: "Practise IELTS and PTE in real exam conditions in Putalisadak." },
  { icon: Globe2, title: "One Team, Every Step", desc: "Test prep, admissions and visa handled together, not handed off." },
  { icon: Plane, title: "Pre-Departure Support", desc: "Briefings on travel, arrival and student life before you fly." },
];

export function WhyChooseUs() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#0F2C59] rounded-3xl p-8 sm:p-12 text-white border border-brand-navy-700/60 shadow-xl">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black">Why Students Choose Global Guidelines</h2>
          <p className="text-xs sm:text-sm text-slate-300">Trusted guidance from Kathmandu to the world&apos;s top universities.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-red/15 text-brand-red flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MeetCounselors({ members }: { members: TeamMember[] }) {
  if (!members.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Meet Your Counselors" subtitle="Experienced advisors and trainers who know every step of the process." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {members.slice(0, 4).map((m) => (
          <div key={m.id} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden text-center">
            <div className="relative aspect-square bg-slate-100">
              {m.avatarUrl ? (
                <Image src={m.avatarUrl} alt={m.name} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-black text-[#0F2C59]">{m.name[0]}</div>
              )}
            </div>
            <div className="p-4 space-y-1">
              <div className="text-sm font-bold text-slate-900">{m.name}</div>
              <div className="text-[11px] text-slate-500 leading-snug">{m.role}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-6">
        <Link href="/team" className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1">
          Meet the full team <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}

export function StudentLifeGallery({ moments }: { moments: CelebrationMoment[] }) {
  if (!moments.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Life at Global Guidelines" subtitle="Visa grants, counselling sessions and send-offs from our Putalisadak office." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {moments.slice(0, 8).map((m) => (
          <figure key={m.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-2xs">
            <div className="relative aspect-square bg-slate-100 overflow-hidden">
              <Image src={m.imageUrl} alt={m.title} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <figcaption className="px-3 py-2.5">
              <div className="text-xs font-bold text-slate-900 truncate">{m.title}</div>
              {m.subtitle && <div className="text-[10px] text-slate-500 truncate">{m.subtitle}</div>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function LatestInsights({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0F2C59]">Latest Visa News & Insights</h2>
          <p className="text-xs sm:text-sm text-slate-600">Policy changes and practical guides from our counselors.</p>
        </div>
        <Link href="/insights" className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1">
          View all insights <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((a) => (
          <Link key={a.id} href={`/insights/${a.slug}`} className="group bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] bg-slate-100">
              {a.coverImageUrl && (
                <Image src={a.coverImageUrl} alt={a.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              )}
            </div>
            <div className="p-5 space-y-2 flex-1 flex flex-col">
              <span className="self-start text-[10px] font-bold uppercase tracking-wider text-brand-red bg-red-50 px-2 py-0.5 rounded-md">{a.category}</span>
              <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-[#0F2C59]">{a.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 flex-1">{a.excerpt}</p>
              {a.publishedAt && (
                <div className="text-[11px] text-slate-400 pt-1">
                  {a.publishedAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  { q: "Is the first counselling session free?", a: "Yes. Your first counselling session is free. We review your academic profile, budget and goals, and suggest the destinations and courses that fit you." },
  { q: "Which countries do you help students apply to?", a: "We guide students to the USA, United Kingdom, Australia, New Zealand, Canada and Europe, including admissions, scholarships and student visa filing." },
  { q: "Do I need IELTS or PTE to study abroad?", a: "Most universities ask for an English test score such as IELTS, PTE or TOEFL. The score you need depends on the university and course. Our counselors tell you the exact requirement for your choices." },
  { q: "Can you register me for IELTS, PTE or TOEFL?", a: "Yes. Request your test seat on our Test Registration page and our team will call you to confirm the date and fee." },
  { q: "When should I start my application?", a: "Ideally 8 to 12 months before your intake. That leaves time for test preparation, applications, scholarships and the visa process without rushing." },
  { q: "Can I send my documents online?", a: "Yes. Upload your transcripts, test scores and passport through our online document portal and a counselor will review them." },
  { q: "Where is your office?", a: "Our head office is on Level 3, Brihaspati Sadan, Putalisadak (near Laxmi Plaza), Kathmandu. You can also book a counselling session online." },
];

export function HomeFAQ() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Frequently Asked Questions" subtitle="Quick answers to what students ask us most." />
      <div className="space-y-3">
        {FAQS.map(({ q, a }) => (
          <details key={q} className="group bg-white rounded-2xl border border-slate-200/90 shadow-2xs open:shadow-sm">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 text-sm font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <ChevronDown className="w-4 h-4 text-brand-red flex-shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 -mt-1 text-xs text-slate-600 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function TalkToCounselor() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
          <h2 className="text-xl sm:text-2xl font-black text-[#0F2C59]">Still have questions? Talk to a counselor today.</h2>
          <p className="text-xs sm:text-sm text-slate-600">Call, message us on WhatsApp, or book a free session at our Putalisadak office.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <a href={`tel:${HOTLINE}`} className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#0F2C59] text-[#0F2C59] font-bold px-5 py-3 rounded-xl text-xs whitespace-nowrap transition">
            <Phone className="w-4 h-4" /> Call Us
          </a>
          <a
            href={`https://wa.me/${HOTLINE.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs whitespace-nowrap transition"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-600 text-white font-bold px-5 py-3 rounded-xl text-xs whitespace-nowrap shadow-md transition">
            <MessageSquare className="w-4 h-4" /> Book Free Counselling
          </Link>
        </div>
      </div>
    </section>
  );
}
