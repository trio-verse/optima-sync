import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { projectCostService } from "@/services/ProjectServices/ProjectCostService";
import type { CreateCostInput, UpdateCostInput } from "@/types/project";

export const ProjectCostKeys = {
  all: ["projectCost"] as const,
  byOrg: (orgId: string) => [...ProjectCostKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectCostKeys.byOrg(orgId), projectId] as const,
  list: (orgId: string, projectId: number) =>
    [...ProjectCostKeys.byProject(orgId, projectId), "list"] as const,
};

export function useProjectCosts(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectCostKeys.list(orgId, projectId),
    queryFn: () => projectCostService.list(orgId, projectId),
    enabled: Boolean(orgId) && Boolean(projectId),
  });
}
export function useCreateProjectCost(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateCostInput) =>
      projectCostService.create(orgId, input, projectId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectCostKeys.byProject(orgId, projectId),
      });
    },
    
  });
}

export function useUpdateProjectCost(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      costId,
      input,
    }: {
      costId: number;
      input: UpdateCostInput;
    }) => projectCostService.update(projectId, costId, orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectCostKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useDeleteProjectCost(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (costId: number) =>
      projectCostService.remove(orgId, projectId, costId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ProjectCostKeys.byOrg(orgId) });
    },
  });
}
