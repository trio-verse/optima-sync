import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCampaigns } from "@/actions/CampaignsActions/campaigns";

export function useCampaigns(orgId: string, enabled = true) {
  const queryClient = useQueryClient();
  const campaignsQuery = useQuery({
    queryKey: ["campaigns", orgId],
    queryFn: async () => {
      const res = await getCampaigns(orgId);
      return res?.success ? res.data || [] : [];
    },
    enabled: enabled && !!orgId,
    staleTime: 5 * 60 * 1000,
  });
  return {
    campaigns: campaignsQuery.data || [],
    loadingcampaigns: campaignsQuery.isLoading,
  };
}
