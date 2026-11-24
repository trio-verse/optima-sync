import {
  getCampaignAnalytics,
  getCampaignContents,
} from "@/actions/campaignDetails";
import { CampaignStats } from "@/types";
import CampaignStatsComp from "./CampaignStatsComp";

export default async function CampaignDetails({ orgId, campaignId }) {
  const [analyticsRes, contentsRes] = await Promise.all([
    getCampaignAnalytics(campaignId, orgId),
    getCampaignContents(campaignId, orgId),
  ]);

  const rawData = analyticsRes.data as CampaignStats;

  return (
    <CampaignStatsComp
      rawData={rawData}
      campaignId={campaignId}
      contentsRes={contentsRes}
      orgId={orgId}
    />
  );
}
