"use server";

import type { Project } from "@/types/project";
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

export async function getProjectById(
  orgId: string,
  projectId: number,
): Promise<ApiResponse<Project>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  if (!projectId) {
    return {
      success: false,
      status: 400,
      error: "Project ID is missing.",
    };
  }

  return http<Project>(`/projects/${projectId}`, {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}