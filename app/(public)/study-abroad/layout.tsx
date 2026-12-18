import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "Study Abroad Destinations & Universities",
  description:
    "Compare universities, courses, intakes and visa routes for Nepali students in the USA, UK, Australia, New Zealand, Canada and Europe.",
  path: "/study-abroad",
});

export default function StudyAbroadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
