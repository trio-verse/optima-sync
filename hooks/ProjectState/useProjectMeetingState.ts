import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProjectMeetingService } from "@/services/ProjectServices/ProjectMeetingService";
import type { CreateMeetingInput, UpdateMeetingInput } from "@/types/project";

export const ProjectMeetingKeys = {
  all: ["projectMeetings"] as const,
  byOrg: (orgId: string) => [...ProjectMeetingKeys.all, orgId] as const,
  byProject: (orgId: string, projectId: number) =>
    [...ProjectMeetingKeys.byOrg(orgId), projectId] as const,
  list: (orgId: string, projectId: number) =>
    [...ProjectMeetingKeys.byProject(orgId, projectId), "list"] as const,
};

export function useProjectMeetings(orgId: string, projectId: number) {
  return useQuery({
    queryKey: ProjectMeetingKeys.list(orgId, projectId),
    queryFn: () => ProjectMeetingService.list(projectId, orgId),
    enabled: Boolean(orgId) && Boolean(projectId),
  });
}

export function useCreateProjectMeeting(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateMeetingInput) =>
      ProjectMeetingService.create(projectId, orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectMeetingKeys.byProject(orgId, projectId),
      });
    },
  });
}
export function useUpdateProjectMeeting(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      input,
      meetingId,
    }: {
      input: UpdateMeetingInput;
      meetingId: number;
    }) => ProjectMeetingService.update(projectId, orgId, meetingId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectMeetingKeys.byProject(orgId, projectId),
      });
    },
  });
}
export function useDeleteProjectMeeting(orgId: string, projectId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (meetingId: number) =>
      ProjectMeetingService.remove(projectId, meetingId, orgId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ProjectMeetingKeys.byProject(orgId, projectId),
      });
    },
  });
}
