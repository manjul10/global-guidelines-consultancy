import { pageMetadata } from "@/lib/seo/site";

export const metadata = pageMetadata({
  title: "Upload Documents for a Free Assessment",
  description:
    "Send your transcripts, passport and test scores securely and get a free study abroad eligibility assessment from our counselors.",
  path: "/upload",
});

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
