import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createIndustry,
  getIndustries,
  updateIndustry,
} from "@/actions/IndustryActions/industryActions";
import { Industry } from "@/types";

export function useIndustries(orgId: string, enabled = true) {
  const queryClient = useQueryClient();
  const queryKey = ["industries", orgId];
  const industriesQuery = useQuery({
    queryKey: ["industries", orgId],
    queryFn: async () => {
      const res = await getIndustries(orgId);
      return res?.success ? res.data || [] : [];
    },
    enabled: enabled && !!orgId,
    staleTime: 5 * 60 * 1000,
  });

  const createMutation = useMutation({
    mutationFn: async (industry: Industry) => {
      const response = await createIndustry(industry, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to create organization");
      }
      return response.data;
    },
    onSuccess: (createdIndustry: Industry) => {
      queryClient.setQueryData<Industry[]>(queryKey, (oldIndustrys) => [
        createdIndustry,
        ...(oldIndustrys || []),
      ]);
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (industry: Industry) => {
      const response = await updateIndustry(industry.id, industry, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to update organization");
      }
      return response.data;
    },
    onSuccess: (updatedIndustry: Industry) => {
      queryClient.setQueryData<Industry[]>(queryKey, (oldIndustrys) => {
        if (!oldIndustrys) return oldIndustrys;

        return oldIndustrys.map((Industry) =>
          Industry.id === updatedIndustry.id ? updatedIndustry : Industry,
        );
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });

  return {
    industries: industriesQuery.data || [],
    loadingindustries: industriesQuery.isLoading,
    isError: industriesQuery.isError,
    error: industriesQuery.error?.message,
    addIndustry: createMutation.mutate,
    isAdding: createMutation.isPending,
    submitted: createMutation.isSuccess,
    updateIndustry: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    updateError: updateMutation.error?.message,
  };
}
