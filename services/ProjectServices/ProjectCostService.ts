import {
  createProjectCost,
  deleteProjectCost,
  getProjectCosts,
  updateProjectCost,
} from "@/actions/ProjectAction/expenseActions";
import { unwrap } from "@/lib/api/api-response";
import type { CreateCostInput, UpdateCostInput } from "@/types/project";
export const projectCostService = {
  list: (orgId: string, projectId: number) =>
    unwrap(getProjectCosts(projectId, orgId)),

  create: (orgId: string, costData: CreateCostInput, projectId: number) => {
    unwrap(createProjectCost(projectId, orgId, costData));
  },
  update: (
    projectId: number,
    costId: number,
    orgId: string,
    costData: UpdateCostInput,
  ) => {
    unwrap(updateProjectCost(projectId, costId, orgId, costData));
  },
  remove: (orgId: string, projectId: number, costId: number) => {
    unwrap(deleteProjectCost(projectId, costId, orgId));
  },
};
