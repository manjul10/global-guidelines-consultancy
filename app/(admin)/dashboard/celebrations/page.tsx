import AdminComingSoon from "@/components/admin/AdminComingSoon";
import { ADMIN_COMING_SOON } from "@/lib/admin/comingSoon";
import { getAllCelebrationMoments } from "@/lib/modules/celebrations/service";
import CelebrationManager from "@/components/admin/CelebrationManager";

export default async function AdminCelebrationsPage() {
  if (ADMIN_COMING_SOON.has("/dashboard/celebrations")) {
    return <AdminComingSoon title="Life & Celebrations" description="Managing the celebrations gallery from the dashboard is coming soon. The current photos stay live on the website." />;
  }
  const items = await getAllCelebrationMoments();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <CelebrationManager initialItems={items} />
    </div>
  );
}
