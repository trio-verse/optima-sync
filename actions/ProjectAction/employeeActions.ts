"use server";

import type {
  ProjectEmployee,
  CreateProjectEmployeeInput,
  UpdateProjectEmployeeInput,
} from "@/types/project";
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

export async function getProjectEmployees(
  projectId: number,
  orgId: string,
): Promise<ApiResponse<ProjectEmployee[]>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectEmployee[]>(`/projects/${projectId}/employees`, {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}

export async function createProjectEmployee(
  projectId: number,
  orgId: string,
  employeeData: CreateProjectEmployeeInput,
): Promise<ApiResponse<ProjectEmployee>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectEmployee>(`/projects/${projectId}/employees`, {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: employeeData,
  });
}

export async function updateProjectEmployee(
  projectId: number,
  employeeId: number,
  orgId: string,
  employeeData: UpdateProjectEmployeeInput,
): Promise<ApiResponse<ProjectEmployee>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<ProjectEmployee>(
    `/projects/${projectId}/employees/${employeeId}`,
    {
      method: "PATCH",
      headers: {
        "X-Organization-ID": orgId,
      },
      body: employeeData,
    },
  );
}

export async function deleteProjectEmployee(
  projectId: number,
  employeeId: number,
  orgId: string,
): Promise<ApiResponse<void>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<void>(`/projects/${projectId}/employees/${employeeId}`, {
    method: "DELETE",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}