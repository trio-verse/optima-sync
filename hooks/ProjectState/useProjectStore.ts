import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { projectService } from "@/services/ProjectServices/ProjectService";
import { error } from "node:console";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";

export const projectkeys = {
  all: ["project"] as const,
  byOrg: (orgId: string) => [...projectkeys.all, orgId] as const,
  list: (orgId: string) => [...projectkeys.byOrg(orgId), "list"] as const,
};

export function useProjects(orgId: string) {
  return useQuery({
    queryKey: projectkeys.list(orgId),
    queryFn: () => projectService.list(orgId),
    enabled: Boolean(orgId),
  });
}
export function useCreateProject(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateProjectInput) =>
      projectService.create(orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectkeys.byOrg(orgId) });
    },
    onError: (error) => {
      console.log(error);
    },
  });
}
export function useUpdateProject(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      input,
      projectId,
    }: {
      input: UpdateProjectInput;
      projectId: string;
    }) => {
      const result = await projectService.update(orgId, projectId, input);
      console.log("CLIENT update result:", result);
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectkeys.byOrg(orgId) });
    },
    onError: (err: any) => {
      console.error("CLIENT update error:", {
        message: err?.message,
        status: err?.status,
        details: err?.details,
      });
    },
  });
}

export function useDeleteProject(orgId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (projectId: string) => projectService.remove(orgId, projectId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectkeys.byOrg(orgId) });
    },
  });
}
