"use server";

import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";

export interface CreateProjectRequestBody {
  name: string;
  phone: string;
  email?: string;
  title: string;
  description: string;
  attachments?: Record<string, unknown> | File | FormData;
}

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

export async function sendProjectRequest(
  token: string,
  orgId: string,
  bodyData: CreateProjectRequestBody,
): Promise<ApiResponse<unknown>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<unknown>(`/${token}/project-request`, {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: bodyData,
  });
}

export async function generateProjectToken(
  orgId: string,
  Token?: string,
): Promise<ApiResponse<string>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<string>(`/organizations/get-token`, {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId,
      ...(Token ? { Authorization: `Bearer ${Token}` } : {}),
    },
    cache: "no-store",
  });
}

export async function freezeProjectVersion(
  orgId: string,
  vId: number,
): Promise<ApiResponse<unknown>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  const response = await http<unknown>(`/project/freeze`, {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: { vId },
  });

  if (!response.success && response.status === 404) {
    return {
      success: true,
      status: 200,
      data: null,
    };
  }

  return response;
}