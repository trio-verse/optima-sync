import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { projectQueryBuilderService } from "@/services/ProjectServices/ProjectQueryBuilderService";
import type { QueryPayload } from "@/types/project";

export const ProjectQueryBuilderKeys = {
  all: ["projectQueryBuilder"] as const,
  byOrg: (orgId: string) => [...ProjectQueryBuilderKeys.all, orgId] as const,
  schema: (orgId: string) =>
    [...ProjectQueryBuilderKeys.byOrg(orgId), "schema"] as const,
  results: (orgId: string, queryPayload?: QueryPayload) =>
    [...ProjectQueryBuilderKeys.byOrg(orgId), "results", queryPayload] as const,
};

export function useProjectQueryBuilderSchema(orgId: string) {
  return useQuery({
    queryKey: ProjectQueryBuilderKeys.schema(orgId),
    queryFn: () => projectQueryBuilderService.getSchema(orgId),
    enabled: Boolean(orgId),
  });
}

export function useApplyProjectFilters(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (queryPayload: QueryPayload) =>
      projectQueryBuilderService.applyFilters(orgId, queryPayload),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectQueryBuilderKeys.byOrg(orgId),
      });
    },
  });
}

export function useProjectQueryResults(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (queryPayload: QueryPayload) =>
      projectQueryBuilderService.getResults(orgId, queryPayload),
    onSuccess: (data, queryPayload) => {
      qc.setQueryData(
        ProjectQueryBuilderKeys.results(orgId, queryPayload),
        data,
      );
    },
  });
}