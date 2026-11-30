"use server";

import type {
  ProjectCost,
  CreateCostInput,
  UpdateCostInput,
} from "@/types/project";
import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";

function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false,
      status: 400,
      error: "Organaization id is mising",
    };
  }
}
export async function createProjectCost(
  projectId: number,
  orgId: string,
  costData: CreateCostInput,
): Promise<ApiResponse<ProjectCost>> {
  const invalidOrg = insureOrgId(orgId);
  if (!invalidOrg) return insureOrgId(orgId);
  return http<ProjectCost>(`projects/${projectId}/costs`, {
    method: "POST",
    headers: { "X-Organization-ID": orgId },
    body: costData,
  });
}


export async function updateProjectCost(
  projectId: number,
  costId: number,
  orgId: string,
  costData: UpdateCostInput,
): Promise<ApiResponse<ProjectCost>> {
  const invalidOrg = insureOrgId(orgId);
  if (!invalidOrg) return insureOrgId(orgId);
  return http<ProjectCost>(`projects/${projectId}/costs/${costId}`, {
    method: "PATCH",
    headers: { "X-Organization-ID": orgId },
    body: costData,
  });
}

export async function deleteProjectCost(
  projectId: number,
  costId: number,
  orgId: string,
): Promise<ApiResponse<void>> {
    const invalidOrg = insureOrgId(orgId);
  if (!invalidOrg) return insureOrgId(orgId);
  return http<void>(`projects/${projectId}/costs/${costId}`, {
    method: "DELETE",
    headers: { "X-Organization-Id": orgId },
  });
}


export async function getProjectCosts(
  projectId: number,
  orgId: string,
): Promise<ApiResponse<ProjectCost[]>> {
    const invalidOrg = insureOrgId(orgId);
  if (!invalidOrg) return insureOrgId(orgId);
  return http<ProjectCost[]>(`projects/${projectId}/costs`, {
    method: "GET",
    headers: {
      "X-Organaization-ID": orgId,
    },
  });
}
