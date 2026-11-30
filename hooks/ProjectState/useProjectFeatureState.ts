import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectFeatureService } from "@/services/ProjectServices/ProjectFeatureService"; 
import type {
  CreateFeatureInput,
  UpdateFeatureInput,
  FeatureStatus,
} from "@/types/project";

export const ProjectFeatureKeys = {
  all: ["projectFeature"] as const,
  byOrg: (orgId: string) => [...ProjectFeatureKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectFeatureKeys.byOrg(orgId), projectId] as const,
  list: (orgId: string, projectId: number) =>
    [...ProjectFeatureKeys.byProject(orgId, projectId), "list"] as const,
};

export function useProjectFeatures(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectFeatureKeys.list(orgId, projectId),
    queryFn: () => projectFeatureService.list(orgId, projectId),
    enabled: Boolean(orgId) && Boolean(projectId),
  });
}

export function useCreateProjectFeature(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateFeatureInput) =>
      projectFeatureService.create(orgId, projectId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectFeatureKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useUpdateProjectFeature(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      featureId,
      input,
    }: {
      featureId: number;
      input: UpdateFeatureInput;
    }) => projectFeatureService.update(orgId, projectId, featureId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectFeatureKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useDeleteProjectFeature(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (featureId: number) =>
      projectFeatureService.remove(orgId, projectId, featureId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectFeatureKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useUpdateProjectFeatureStatus(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      featureId,
      status,
    }: {
      featureId: number;
      status: FeatureStatus;
    }) => projectFeatureService.updateStatus(orgId, projectId, featureId, status),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectFeatureKeys.byProject(orgId, projectId),
      });
    },
  });
}