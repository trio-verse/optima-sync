"use server";

import type {
  ProjectFeature,
  CreateFeatureInput,
  UpdateFeatureInput,
  FeatureStatus,
} from "@/types/project";
import { ApiResponse } from "@/lib/api/api-response";
import { http } from "@/lib/api/clientV2";

function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false,
      status: 400,
      error: "Organaization id is mising",
    };
  }
  return undefined;
}

export async function getProjectFeatures(
  projectId: number,
  orgId: string,
): Promise<ApiResponse<ProjectFeature[]>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;
  return http<ProjectFeature[]>(`/projects/${projectId}/features`, {
    method: "GET",
    headers: {
      "X-Organaization-ID": orgId,
    },
  });
}

export async function createProjectFeature(
  projectId: number,
  orgId: string,
  featureData: CreateFeatureInput,
): Promise<ApiResponse<ProjectFeature>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return insureOrgId(orgId);
  const payload: Record<string, unknown> = {
    name: featureData.name,
    description: featureData.description || undefined,
    status: featureData.status || "new",
  };

  return http<ProjectFeature>(`/projects/${projectId}/features`, {
    method: "POST",
    headers: { "X-Organization-ID": orgId },
    body: payload,
  });
}

export async function updateProjectFeature(
  projectId: number,
  featureId: number,
  orgId: string,
  featureData: UpdateFeatureInput,
): Promise<ApiResponse<ProjectFeature>> {
 const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return insureOrgId(orgId);
  
  return http<ProjectFeature>(`/projects/${projectId}/features/${featureId}`, {
    method: "PATCH",
    headers: { "X-Organization-Id": orgId },
    body: featureData,
  });
}

export async function deleteProjectFeature(
  projectId: number,
  featureId: number,
  orgId: string,
): Promise<ApiResponse<ProjectFeature>> {
  return http<ProjectFeature>(`/projects/${projectId}/features/${featureId}`, {
    method: "DELETE",
    headers: { "X-Organization-Id": orgId },
  });
}
export async function updateProjectFeatureStatus(
  projectId: number,
  featureId: number,
  orgId: string,
  status: FeatureStatus,
): Promise<ApiResponse<ProjectFeature>> {
   const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return insureOrgId(orgId);

  return http<ProjectFeature>(
    `/projects/${projectId}/features/${featureId}/status`,
    { method: "PATCH", headers: { "X-Organization-Id": orgId }, body: {status} },
  );
}
