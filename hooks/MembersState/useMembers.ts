import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getMembers } from "@/actions/MemberActions/membersAction";


export function useMembers(orgId:string, enabled = true) {
    const queryClient = useQueryClient();
  const MembersQuery = useQuery( {
          queryKey: ["members", orgId],
          queryFn: async () => {
            const res = await getMembers(orgId);
            return res?.success ? res.data || [] : [];
          },
          enabled: enabled && !!orgId,
          staleTime: 5 * 60 * 1000,
        },
  );
  return {
    members: MembersQuery.data || [],
    loadingMembers: MembersQuery.isLoading,
  
  };
}