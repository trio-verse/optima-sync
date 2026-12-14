import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProjectVersionService } from "@/services/ProjectServices/ProjectVersionService";

export const ProjectVersionKeys = {
  all: ["projectVersions"] as const,
  byOrg: (orgId: string) => [...ProjectVersionKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectVersionKeys.byOrg(orgId), projectId] as const,
  list: (orgId: string, projectId: number) =>
    [...ProjectVersionKeys.byProject(orgId, projectId), "list"] as const,
  detail: (orgId: string, projectId: number, versionId: number) =>
    [
      ...ProjectVersionKeys.byProject(orgId, projectId),
      "detail",
      versionId,
    ] as const,
};

export function useProjectVersions(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectVersionKeys.list(orgId, projectId),
    queryFn: () => ProjectVersionService.list(projectId, orgId),
    enabled: Boolean(orgId) && Boolean(projectId),
  });
}

export function useProjectVersion(
  orgId: string,
  projectId: number,
  versionId: number,
) {
  return useQuery({
    queryKey: ProjectVersionKeys.detail(orgId, projectId, versionId),
    queryFn: () => ProjectVersionService.getById(projectId, versionId, orgId),
    enabled: Boolean(orgId) && Boolean(projectId) && Boolean(versionId),
  });
}

export function useUpdateProjectVersion(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      versionId,
      input,
    }: {
      versionId: number;
      input: Record<string, any>;
    }) => ProjectVersionService.update(projectId, versionId, orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectVersionKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useFreezeProjectVersion(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (versionId: number) =>
      ProjectVersionService.freeze(projectId, versionId, orgId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectVersionKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useDeleteProjectVersion(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (versionId: number) =>
      ProjectVersionService.remove(projectId, versionId, orgId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectVersionKeys.byProject(orgId, projectId),
      });
    },
  });
}
