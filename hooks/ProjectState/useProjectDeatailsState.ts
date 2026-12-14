import { useQuery} from "@tanstack/react-query";
import { projectService } from "@/services/ProjectServices/ProjectDetailsService";
import type { Project } from "@/types/project";
export const ProjectKeys = {
  all: ["project"] as const,
  byOrg: (orgId: string) => [...ProjectKeys.all, orgId] as const,
  byId: (orgId: string, projectId: number) =>
    [...ProjectKeys.byOrg(orgId), projectId] as const,
  detail: (orgId: string, projectId: number) =>
    [...ProjectKeys.byId(orgId, projectId), "detail"] as const,
};

export function useProject(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectKeys.detail(orgId, projectId),
    queryFn: () => projectService.getById(orgId, projectId),
    enabled: Boolean(orgId) && Boolean(projectId),

    select: (res) => ((res as any)?.data ?? res) as Project,
  });
}