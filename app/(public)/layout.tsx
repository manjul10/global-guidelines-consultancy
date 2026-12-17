import PublicHeader from "@/components/public/Header";
import PublicFooter from "@/components/public/Footer";
import FloatingCallTab from "@/components/public/FloatingCallTab";
import { ORGANIZATION_SCHEMA, jsonLd } from "@/lib/seo/site";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Business details for Google (name, address, phone, social profiles) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ORGANIZATION_SCHEMA)} />
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <FloatingCallTab />
      <PublicFooter />
    </div>
  );
}
