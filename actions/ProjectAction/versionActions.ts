"use server";
import { cookies } from "next/headers";
import { api } from "@/lib/api/client";
import type { ProjectVersion } from "@/types/project";
import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";
function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false as const,
      status: 400,
      error: "Organization ID is missing.",
    };
  }
  return undefined;
}
export async function getVersions(
  projectId: number,
  orgId: string,
): Promise<ApiResponse<ProjectVersion[]>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectVersion[]>(`/projects/${projectId}/versions`, {
    method: "GET",
    headers: {
      "X-Organization-Id": orgId,
    },
  });
}

export async function getVersionById(
  projectId: number,
  versionId: number,
  orgId: string,
): Promise<ApiResponse<ProjectVersion>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectVersion>(`/projects/${projectId}/versions/${versionId}`, {
    method: "GET",
    headers: {
      "X-Organization-Id": orgId,
    },
  });
}

export async function updateVersion(
  projectId: number,
  versionId: number,
  orgId: string,
  formData: Record<string, any>,
): Promise<ApiResponse<ProjectVersion>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  const body: Record<string, unknown> = {
    title: formData.title,
    description: formData.description,
  };

  const changeDescription =
    formData.change_description ?? formData.changeDescription;
  if (changeDescription !== undefined) {
    body.change_description = changeDescription;
  }

  return http<ProjectVersion>(`/projects/${projectId}/versions/${versionId}`, {
    method: "PATCH",
    headers: {
      "X-Organization-Id": orgId,
    },
    body,
  });
}

export async function freezeVersion(
  projectId: number,
  versionId: number,
  orgId: string,
): Promise<ApiResponse<ProjectVersion>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectVersion>(
    `/projects/${projectId}/versions/${versionId}/freeze`,
    {
      method: "POST",
      headers: {
        "X-Organization-Id": orgId,
      },
      body: {},
    },
  );
}
export async function deleteVersion(
  projectId: number,
  versionId: number,
  orgId: string,
): Promise<ApiResponse<void>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<void>(`/projects/${projectId}/versions/${versionId}`, {
    method: "DELETE",
    headers: {
      "X-Organization-Id": orgId,
    },
  });
}
