import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { projectEmployeeService } from "@/services/ProjectServices/ProjectEmployeeService";
import type {
  CreateProjectEmployeeInput,
  UpdateProjectEmployeeInput,
} from "@/types/project";

export const ProjectEmployeeKeys = {
  all: ["projectEmployee"] as const,
  byOrg: (orgId: string) => [...ProjectEmployeeKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectEmployeeKeys.byOrg(orgId), projectId] as const,
  list: (orgId: string, projectId: number) =>
    [...ProjectEmployeeKeys.byProject(orgId, projectId), "list"] as const,
};

export function useProjectEmployees(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectEmployeeKeys.list(orgId, projectId),
    queryFn: () => projectEmployeeService.list(orgId, projectId),
    enabled: Boolean(orgId) && Boolean(projectId),
  });
}

export function useCreateProjectEmployee(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateProjectEmployeeInput) =>
      projectEmployeeService.create(orgId, input, projectId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectEmployeeKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useUpdateProjectEmployee(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      employeeId,
      input,
    }: {
      employeeId: number;
      input: UpdateProjectEmployeeInput;
    }) => projectEmployeeService.update(projectId, employeeId, orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectEmployeeKeys.byProject(orgId, projectId),
      });
    },
  });
}

export function useDeleteProjectEmployee(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (employeeId: number) =>
      projectEmployeeService.remove(orgId, projectId, employeeId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectEmployeeKeys.byProject(orgId, projectId),
      });
    },
  });
}
