"use server";

import type { QuotationPreviewData, QuotationPdfData } from "@/types/project";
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


export async function previewQuotation(
  orgId: string,
  projectId: number,
  versionId: number,
): Promise<ApiResponse<QuotationPreviewData>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  if (!versionId) {
    return {
      success: false,
      status: 400,
      error: "Version ID is required.",
    };
  }

  return http<QuotationPreviewData>(
    `/projects/${projectId}/versions/${versionId}/quotations/preview`,
    {
      method: "GET",
      headers: {
        "X-Organization-Id": orgId,
      },
    },
  );
}


export async function generateQuotationPdf(
  orgId: string,
  projectId: number,
  versionId: number,
): Promise<ApiResponse<QuotationPdfData>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  if (!versionId) {
    return {
      success: false,
      status: 400,
      error: "Version ID is required.",
    };
  }

  return http<QuotationPdfData>(
    `/projects/${projectId}/versions/${versionId}/quotations/generate-pdf`,
    {
      method: "POST",
      headers: {
        "X-Organization-Id": orgId,
      },
      body: {},
    },
  );
}