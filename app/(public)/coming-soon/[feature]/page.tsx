import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, FileText, Handshake, MessageSquare, Phone, ShieldCheck } from "lucide-react";

const FEATURES = {
  "partner-portal": {
    icon: Handshake,
    title: "Partner Portal",
    body: "A dedicated login for partner agents and institutions to refer students and follow their progress.",
  },
  careers: {
    icon: Briefcase,
    title: "Careers at Global Guidelines",
    body: "Open roles for counselors, test trainers and visa officers, with online applications.",
  },
  "privacy-policy": {
    icon: ShieldCheck,
    title: "Privacy Policy",
    body: "How we collect, store and protect the personal details and documents you share with us.",
  },
  terms: {
    icon: FileText,
    title: "Terms of Service",
    body: "The terms that apply when you use this website and our counseling services.",
  },
} as const;

type FeatureKey = keyof typeof FEATURES;

export function generateStaticParams() {
  return Object.keys(FEATURES).map((feature) => ({ feature }));
}

export function generateMetadata({ params }: { params: { feature: string } }) {
  const f = FEATURES[params.feature as FeatureKey];
  return {
    title: f ? `${f.title} · Coming Soon` : "Coming Soon",
    robots: { index: false, follow: true },
  };
}

export default function ComingSoonPage({ params }: { params: { feature: string } }) {
  const feature = FEATURES[params.feature as FeatureKey];
  if (!feature) notFound();
  const Icon = feature.icon;

  return (
    <div className="py-8 md:py-12 lg:py-20 bg-slate-50">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-brand-navy text-white flex items-center justify-center mx-auto shadow-md">
          <Icon className="w-7 h-7" />
        </div>
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
          Coming soon
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">{feature.title}</h1>
        <p className="text-sm text-slate-600 leading-relaxed">{feature.body} We&apos;re building it now.</p>
        <p className="text-xs text-slate-500">In the meantime, our team is happy to help directly.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/contact" className="inline-flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red-600 text-white font-bold py-3 px-5 rounded-xl text-xs shadow-md transition">
            <MessageSquare className="w-4 h-4" />
            <span>Contact Our Team</span>
          </Link>
          <a href="tel:+9779702709933" className="inline-flex items-center justify-center space-x-2 bg-white border border-slate-300 hover:border-brand-navy text-brand-navy font-bold py-3 px-5 rounded-xl text-xs transition">
            <Phone className="w-4 h-4" />
            <span>+977-970-2709933</span>
          </a>
        </div>
      </div>
    </div>
  );
}
