import { Clock } from "lucide-react";

export default function AdminComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="max-w-xl mx-auto mt-12 bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4 shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
        <Clock className="w-6 h-6" />
      </div>
      <span className="inline-block text-[11px] font-bold uppercase tracking-widest bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
        Coming soon
      </span>
      <h1 className="text-2xl font-black text-brand-navy">{title}</h1>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
