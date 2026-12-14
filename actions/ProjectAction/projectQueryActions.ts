"use server";

import type {
  QueryBuilderSchema,
  QueryPayload,
  QueryResultsResponse,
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


export async function getProjectQueryBuilderSchema(
  orgId: string,
): Promise<ApiResponse<QueryBuilderSchema>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<QueryBuilderSchema>("/projects/query-builder", {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}


export async function applyProjectFilters(
  orgId: string,
  queryPayload: QueryPayload,
): Promise<ApiResponse<unknown>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<unknown>("/projects/query-builder/apply", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: { query: queryPayload },
  });
}


export async function getProjectQueryResults(
  orgId: string,
  queryPayload: QueryPayload,
): Promise<ApiResponse<QueryResultsResponse>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<QueryResultsResponse>("/projects/query-builder/results", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: { query: queryPayload },
  });
}