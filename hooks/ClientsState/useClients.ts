import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getClients } from "@/actions/ClientActions/clientActions";

export function useClients(orgId:string, enabled = true) {
    const queryClient = useQueryClient();
    const clientsQuery = useQuery({
            queryKey: ["clients", orgId],
            queryFn: async () => {
              const res = await getClients(orgId);
              return res?.success ? res.data || [] : [];
            },
            enabled: enabled && !!orgId,
            staleTime: 5 * 60 * 1000,
    } 
  );
  return {
    clients: clientsQuery.data || [],
    loadingclients: clientsQuery.isLoading,
  
  };
}