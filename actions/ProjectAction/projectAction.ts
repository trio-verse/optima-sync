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
  formData: CreateProjectInput & Record<string, any>,
): Promise<ApiResponse<Project>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  const rawClientId = formData.client_id;
  const clientId = Number(rawClientId);

  if (!rawClientId || Number.isNaN(clientId) || clientId < 1) {
    return {
      success: false,
      status: 400,
      error: "Please select a valid client.",
    };
  }

  const subTotal = Number(formData.sub_total ?? formData.subTotal ?? 0);
  const profitPercentage = Number(
    formData.profit_percentage ?? formData.profitPercentage ?? 0,
  );
  const totalAmount = Number(
    formData.total_amount ?? formData.totalAmount ?? 0,
  );

  const payload: Record<string, unknown> = {
    client_id: clientId,
    title: formData.title,
    description: formData.description,
    start_date: formData.start_date || undefined,
    end_date: formData.end_date || undefined,
    duration: formData.duration || undefined,
    sub_total: Number.isNaN(subTotal) ? 0 : subTotal,
    profit_percentage: Number.isNaN(profitPercentage) ? 0 : profitPercentage,
    total_amount: Number.isNaN(totalAmount) ? 0 : totalAmount,
    discount:
      formData.discount !== undefined ? Number(formData.discount) : undefined,
    tax: formData.tax !== undefined ? Number(formData.tax) : undefined,
    payment_terms: formData.payment_terms || undefined,
  };

  if (formData.issue_date) {
    payload.issue_date = formData.issue_date;
  }
  if (formData.valid_until) {
    payload.valid_until = formData.valid_until;
  }
  return http<Project>("/projects", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: payload,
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
    method: "PATCH",
    headers: {
        "X-Organization-ID": orgId 
    },
    body: formData,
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
      "X-Organization-ID": orgId 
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
       "X-Organization-ID": orgId 
    },
  });
}
