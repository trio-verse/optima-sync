import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProjectQuotationService } from "@/services/ProjectServices/ProjectQuotationService";
import { ProjectVersionKeys } from "@/hooks/ProjectState/useProjectVersionState";

export const ProjectQuotationKeys = {
  all: ["projectQuotations"] as const,
  byOrg: (orgId: string) => [...ProjectQuotationKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectQuotationKeys.byOrg(orgId), projectId] as const,
  byVersion: (orgId: string, projectId: number, versionId: number) =>
    [...ProjectQuotationKeys.byProject(orgId, projectId), versionId] as const,
  preview: (orgId: string, projectId: number, versionId: number) =>
    [...ProjectQuotationKeys.byVersion(orgId, projectId, versionId), "preview"] as const,
};

export function useProjectQuotationPreview(
  orgId: string,
  projectId: number,
  versionId: number,
) {
  return useQuery({
    queryKey: ProjectQuotationKeys.preview(orgId, projectId, versionId),
    queryFn: () => ProjectQuotationService.preview(orgId, projectId, versionId),
    enabled: Boolean(orgId) && Boolean(projectId) && Boolean(versionId),
  });
}

export function useGenerateQuotationPdf(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (versionId: number) =>
      ProjectQuotationService.generatePdf(orgId, projectId, versionId),
    onSuccess: (_data, versionId) => {
      qc.invalidateQueries({
        queryKey: ProjectQuotationKeys.byVersion(orgId, projectId, versionId),
      });
      qc.invalidateQueries({
        queryKey: ProjectVersionKeys.byProject(orgId, projectId),
      });
    },
  });
}