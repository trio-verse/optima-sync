import { getProjectById } from "@/actions/ProjectAction/projectDetailsAction";
import { unwrap } from "@/lib/api/api-response";

export const projectService = {
  getById: (orgId: string, projectId: number) =>
    unwrap(getProjectById(orgId, projectId)),
};