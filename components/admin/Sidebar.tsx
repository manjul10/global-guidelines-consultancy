"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ADMIN_COMING_SOON } from "@/lib/admin/comingSoon";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Trophy,
  FolderDown,
  MessageSquareQuote,
  Users,
  Inbox,
  Image as ImageIcon,
  ExternalLink,
  LogOut,
  Compass,
  Camera,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Hero Intake Tracks", href: "/dashboard/intakes", icon: Compass },
  { label: "Life & Celebrations", href: "/dashboard/celebrations", icon: Camera },
  { label: "Articles & Insights", href: "/dashboard/articles", icon: FileText },
  { label: "Services", href: "/dashboard/services", icon: Briefcase },
  { label: "Case Studies", href: "/dashboard/case-studies", icon: Trophy },
  { label: "Resources", href: "/dashboard/resources", icon: FolderDown },
  { label: "Testimonials", href: "/dashboard/testimonials", icon: MessageSquareQuote },
  { label: "Team Members", href: "/dashboard/team", icon: Users },
  { label: "Student Inquiries & Docs", href: "/dashboard/inquiries", icon: Inbox },
  { label: "Media Library", href: "/dashboard/media", icon: ImageIcon },
];

export default function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="w-full h-full bg-brand-navy-950 text-slate-200 flex flex-col border-r border-brand-navy-900">
      {/* Brand Header */}
      <div className="p-4 border-b border-brand-navy-900 flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-white p-1 flex-shrink-0 flex items-center justify-center shadow-xs">
          <Image
            src="/logo-emblem.png"
            alt="Global Guidelines Logo"
            width={36}
            height={36}
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h2 className="font-bold text-sm text-white tracking-wide leading-tight">
            GLOBAL GUIDELINES
          </h2>
          <span className="text-[10px] text-brand-red font-semibold uppercase tracking-wider block">
            CMS STUDIO
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => onNavigate?.()}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                isActive
                  ? "bg-brand-red text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
              {ADMIN_COMING_SOON.has(item.href) && (
                <span className="ml-auto text-[9px] font-bold uppercase tracking-wider bg-amber-400/15 text-amber-300 px-1.5 py-0.5 rounded">
                  Soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Utilities */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <Link
          href="/"
          target="_blank"
          onClick={() => onNavigate?.()}
          className="flex items-center space-x-2 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <ExternalLink className="w-4 h-4 text-emerald-400" />
          <span>View Live Portal</span>
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 transition"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

