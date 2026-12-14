import {
  createProjectEmployee,
  deleteProjectEmployee,
  getProjectEmployees,
  updateProjectEmployee,
} from "@/actions/ProjectAction/employeeActions";
import { unwrap } from "@/lib/api/api-response";
import type {
  CreateProjectEmployeeInput,
  UpdateProjectEmployeeInput,
} from "@/types/project";

export const projectEmployeeService = {
  list: (orgId: string, projectId: number) =>
    unwrap(getProjectEmployees(projectId, orgId)),

  create: (
    orgId: string,
    employeeData: CreateProjectEmployeeInput,
    projectId: number,
  ) => unwrap(createProjectEmployee(projectId, orgId, employeeData)),

  update: (
    projectId: number,
    employeeId: number,
    orgId: string,
    employeeData: UpdateProjectEmployeeInput,
  ) => unwrap(updateProjectEmployee(projectId, employeeId, orgId, employeeData)),

  remove: (orgId: string, projectId: number, employeeId: number) =>
    unwrap(deleteProjectEmployee(projectId, employeeId, orgId)),
};