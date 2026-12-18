// Universities Global Guidelines works with, grouped by destination.
// Edit this one file to change the lists on /universities/<country>.
//
// TODO(client): these are the SAMPLE names from the Study Abroad page, not a
// confirmed partner list. Replace them with the client's real universities
// before relying on these pages.

export interface University {
  name: string;
  location: string;
  /** A few example courses or study areas, shown under the name. */
  highlights: string[];
}

export interface UniversityCountry {
  slug: string;
  name: string;
  flag: string;
  /** Short line under the page title. */
  summary: string;
  universities: University[];
}

export const UNIVERSITY_COUNTRIES: UniversityCountry[] = [
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    summary: "F-1 student visa, STEM OPT work rights and merit scholarships.",
    universities: [
      { name: "Arizona State University", location: "Phoenix, Arizona", highlights: ["Computer Science & AI", "Engineering"] },
      { name: "University of South Florida", location: "Tampa, Florida", highlights: ["Cybersecurity", "Information Systems"] },
      { name: "University of North Texas", location: "Denton, Texas", highlights: ["MBA (STEM track)", "Business Analytics"] },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    summary: "One-year master's degrees and the two-year Graduate Route.",
    universities: [
      { name: "University of Greenwich", location: "London, England", highlights: ["Business & Management", "Computing"] },
      { name: "University of Hertfordshire", location: "Hatfield (Greater London)", highlights: ["Engineering", "Health & Nursing"] },
      { name: "Coventry University", location: "Coventry & London", highlights: ["Business", "Data Science"] },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    summary: "Subclass 500 student visa with Genuine Student (GS) guidance.",
    universities: [
      { name: "Macquarie University", location: "Sydney, NSW", highlights: ["Information Technology", "Accounting"] },
      { name: "Deakin University", location: "Melbourne & Geelong, VIC", highlights: ["Nursing", "Engineering"] },
      { name: "Western Sydney University", location: "Sydney, NSW", highlights: ["Business", "Health Sciences"] },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    summary: "Student visa, post-study work visa and February & July intakes.",
    universities: [
      { name: "University of Auckland", location: "Auckland", highlights: ["Engineering", "Business"] },
      { name: "Auckland University of Technology (AUT)", location: "Auckland", highlights: ["Computer & IT", "Business"] },
      { name: "University of Waikato", location: "Hamilton", highlights: ["Management", "Computer Science"] },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    summary: "Study permits, colleges and universities, and post-graduation work.",
    universities: [
      { name: "Humber College", location: "Toronto, Ontario", highlights: ["Diplomas", "Hospitality"] },
      { name: "University of Windsor", location: "Windsor, Ontario", highlights: ["Engineering", "Computer Science"] },
    ],
  },
  {
    slug: "europe",
    name: "Europe",
    flag: "🇪🇺",
    summary: "English-taught degrees in Germany, Finland and across the Schengen area.",
    universities: [
      { name: "IU International University of Applied Sciences", location: "Berlin / Bad Honnef, Germany", highlights: ["Business", "Computer Science"] },
      { name: "Centria University of Applied Sciences", location: "Kokkola, Finland", highlights: ["Business Management", "Engineering"] },
    ],
  },
];

export function getUniversityCountry(slug: string): UniversityCountry | undefined {
  return UNIVERSITY_COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}
