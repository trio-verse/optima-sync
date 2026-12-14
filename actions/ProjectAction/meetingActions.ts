"use server";
import type {
  ProjectMeeting,
  CreateMeetingInput,
  UpdateMeetingInput,
} from "@/types/project";
import { ApiResponse } from "@/lib/api/api-response";
import { http } from "@/lib/api/clientV2";
function insureOrgId<T>(orgId: string): ApiResponse<T> | null {
  if (!orgId) {
    return {
      success: false,
      status: 400,
      error: "Missing organization ID",
    } as ApiResponse<T>;
  }
  return null;
}
export async function getProjectMeetings(
  projectId: number,
  orgId: string,
): Promise<ApiResponse<ProjectMeeting[]>> {
const invalidOrg = insureOrgId<ProjectMeeting[]>(orgId);
if (invalidOrg) return invalidOrg;
  return http<ProjectMeeting[]>(`/projects/${projectId}/meetings`, {
    method: "GET",
    headers: { "X-Organization-Id": orgId },
  });
}
export async function createProjectMeeting(
  projectId: number,
  orgId: string,
  meetingData: CreateMeetingInput,
): Promise<ApiResponse<ProjectMeeting>> {
const invalidOrg = insureOrgId<ProjectMeeting>(orgId);
if (invalidOrg) return invalidOrg;
  return http<ProjectMeeting>(`/projects/${projectId}/meetings`, {
    method: "POST",
    headers: { "X-Organization-Id": orgId },
    body: meetingData,
  });
}
export async function updateProjectMeeting(
  projectId: number,
  meetingId: number,
  orgId: string,
  meetingData: UpdateMeetingInput,
): Promise<ApiResponse<ProjectMeeting>> {
const invalidOrg = insureOrgId<ProjectMeeting>(orgId);
if (invalidOrg) return invalidOrg;
  return http<ProjectMeeting>(`/projects/${projectId}/meetings/${meetingId}`, {
    method: "PATCH",
    headers: { "X-Organization-Id": orgId },
    body: meetingData,
  });
}

export async function deleteProjectMeeting(
  projectId: number,
  meetingId: number,
  orgId: string,
): Promise<ApiResponse<ProjectMeeting>> {
const invalidOrg = insureOrgId<ProjectMeeting>(orgId);
if (invalidOrg) return invalidOrg;
  return http<ProjectMeeting>(`/projects/${projectId}/meetings/${meetingId}`, {
    method: "DELETE",
    headers: { "X-Organization-Id": orgId },
  });
}
