import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { TalkToCounselor } from "@/components/home/HomeSections";
import { UNIVERSITY_COUNTRIES, getUniversityCountry } from "@/lib/data/universities";
import { pageMetadata } from "@/lib/seo/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return UNIVERSITY_COUNTRIES.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: { params: { country: string } }) {
  const country = getUniversityCountry(params.country);
  if (!country) return {};
  return pageMetadata({
    title: `Universities in ${country.name}`,
    description: `Universities in ${country.name} that Global Guidelines helps Nepali students apply to, with admissions and visa support from Kathmandu.`,
    path: `/universities/${country.slug}`,
  });
}

export default function UniversitiesPage({ params }: { params: { country: string } }) {
  const country = getUniversityCountry(params.country);
  if (!country) notFound();

  return (
    <div className="bg-slate-50 pb-12 lg:pb-20 space-y-8 md:space-y-10 lg:space-y-16">
      {/* Intro */}
      <section className="bg-[#0F2C59] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center space-y-4">
          <span className="text-5xl" aria-hidden="true">{country.flag}</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Universities in {country.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {country.summary} We handle your application, offer letter and visa file for each of these universities.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Country switcher */}
        <nav aria-label="Choose a country" className="flex flex-wrap gap-2 justify-center">
          {UNIVERSITY_COUNTRIES.map((c) => {
            const active = c.slug === country.slug;
            return (
              <Link
                key={c.slug}
                href={`/universities/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition ${
                  active
                    ? "bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/30"
                    : "bg-white text-[#0F2C59] border-slate-200 hover:border-brand-red hover:text-brand-red"
                }`}
              >
                <span className="text-base" aria-hidden="true">{c.flag}</span>
                <span>{c.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* University list */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {country.universities.map((u) => (
            <li
              key={u.name}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-lg transition flex flex-col gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-navy-50 text-[#0F2C59] flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-base font-black text-[#0F2C59] leading-snug">{u.name}</h2>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                    <span>{u.location}</span>
                  </p>
                </div>
              </div>
              {u.highlights.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                  {u.highlights.map((h) => (
                    <span key={h} className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-600 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md transition"
          >
            Book Free Counseling <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <TalkToCounselor />
    </div>
  );
}
