import {
  getMarketingAnalytics,
  getEffectiveCampaigns,
  getAllCampaigns,
} from "@/actions/campaigns";
import MarketingAnalyticsDashboard from "@/components/MarketingComponent/MarketingAnalyticsDashboard";

export default async function MarketingOverview(orgId) {


  // جلب البيانات بشكل متوازي لسرعة الأداء
  const [analyticsRes, effectiveRes, campaignsRes] = await Promise.all([
    getMarketingAnalytics(orgId),
    getEffectiveCampaigns(orgId),
    getAllCampaigns(orgId),
  ]);

  // استخراج البيانات مع قيم افتراضية حذرة عند الفشل
  const analytics = analyticsRes?.success ? analyticsRes.data : null;
  const effectiveCampaigns = effectiveRes?.success ? effectiveRes.data : [];
  const initialCampaigns = campaignsRes?.success ? campaignsRes.data : [];

  return (
    <MarketingAnalyticsDashboard
      orgId={orgId}
      analytics={analytics}
      initialCampaigns={initialCampaigns}
      effectiveCampaigns={effectiveCampaigns}
    />
  );
}