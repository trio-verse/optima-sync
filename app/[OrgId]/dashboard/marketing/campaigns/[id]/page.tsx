import {
  getCampaignAnalytics,
  getCampaignContents,
} from "@/actions/campaignDetails";
import CampaignDetails from "@/components/CampaignComponent/CampaignDetails";

interface CampignProps {
  params: Promise<{ id: string; OrgId: string }>;
}

export default async function CampaignDetailsPage({ params }: CampignProps) {
  const resolvedParams = await params;
  const campaignId = resolvedParams?.id;
  const orgId = resolvedParams?.OrgId;
  return (
    <CampaignDetails
      orgId={orgId}
      campaignId={campaignId}
    />
  );
}
