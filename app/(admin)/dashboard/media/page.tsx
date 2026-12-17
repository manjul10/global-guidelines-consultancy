import AdminComingSoon from "@/components/admin/AdminComingSoon";
import { ADMIN_COMING_SOON } from "@/lib/admin/comingSoon";
import { getAllMediaAssets } from "@/lib/modules/media/service";
import MediaUploader from "@/components/admin/MediaUploader";

export default async function AdminMediaPage() {
  if (ADMIN_COMING_SOON.has("/dashboard/media")) {
    return <AdminComingSoon title="Media Library" description="The shared media library is coming soon. Images can still be added inside articles and the other editors." />;
  }
  const assets = await getAllMediaAssets();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-brand-navy">Media & Document Library</h1>
        <p className="text-xs text-slate-500">
          Upload and manage images, brochures, university flyers, and downloadable student guides.
        </p>
      </div>

      <MediaUploader initialAssets={assets} />
    </div>
  );
}
