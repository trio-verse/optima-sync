import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectRequestService } from "@/services/ProjectServices/PublicProjectService";
import type { CreateProjectRequestBody } from "@/actions/ProjectAction/publicProjectActions";

export const ProjectRequestKeys = {
  all: ["projectRequest"] as const,
  byOrg: (orgId: string) => [...ProjectRequestKeys.all, orgId] as const,
  token: (orgId: string) =>
    [...ProjectRequestKeys.byOrg(orgId), "token"] as const,
};

export function useSendProjectRequest(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      token,
      bodyData,
    }: {
      token: string;
      bodyData: CreateProjectRequestBody;
    }) => projectRequestService.sendRequest(token, orgId, bodyData),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectRequestKeys.byOrg(orgId),
      });
    },
  });
}

export function useGenerateProjectToken(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (token?: string) =>
      projectRequestService.generateToken(orgId, token),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectRequestKeys.token(orgId),
      });
    },
  });
}

export function useFreezeProjectVersion(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (versionId: number) =>
      projectRequestService.freezeVersion(orgId, versionId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["projects", orgId],
      });
    },
  });
}
