import {
  getProjectQueryBuilderSchema,
  applyProjectFilters,
  getProjectQueryResults,
} from "@/actions/ProjectAction/projectQueryActions";
import { unwrap } from "@/lib/api/api-response";
import type { QueryPayload } from "@/types/project";

export const projectQueryBuilderService = {
  getSchema: (orgId: string) =>
    unwrap(getProjectQueryBuilderSchema(orgId)),

  applyFilters: (orgId: string, queryPayload: QueryPayload) =>
    unwrap(applyProjectFilters(orgId, queryPayload)),

  getResults: (orgId: string, queryPayload: QueryPayload) =>
    unwrap(getProjectQueryResults(orgId, queryPayload)),
};