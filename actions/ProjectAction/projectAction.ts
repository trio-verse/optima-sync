"use server";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";

import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";
function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false,
      status: 400,
      error: "Organaization Id is mising",
    };
  }
}

export async function createProject(
  orgId: string,
  formData: CreateProjectInput,
): Promise<ApiResponse<Project>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;
  if (!("clientId" in formData)) {
    return {
      success: false,
      status: 400,
      error: "Please select a valid client . ",
    };
  }
  return http<Project>("/projects", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: 
      formData
    ,
  });
}

export async function updateProject(
  orgId: string,
  projectId: string,
  formData: UpdateProjectInput,
): Promise<ApiResponse<Project>> {
  const invalideOrgId = insureOrgId(orgId);
  if (invalideOrgId) return invalideOrgId;

  return http<Project>(`/projects/${projectId}`, {
    method: "UPDATE",
    headers: {
      "X-Organaization-ID": orgId,
    },
    body:formData
  });
}



export async function getProjects(
  orgId: string,
): Promise<ApiResponse<Project[]>> {
  const invalideOrgId = insureOrgId(orgId);
  if (invalideOrgId) return invalideOrgId;
  return http<Project[]>("/projects", {
    method: "GET",
    headers: {
      "X-Organaization-ID": orgId,
    },
  });
}


export async function deleteProject(
  orgId: string,
  projectId: string,
): Promise<ApiResponse<void>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;
  return http<void>(`/projects/${projectId}`, {
    method: "DELETE",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}

