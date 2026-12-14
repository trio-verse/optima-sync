import {
  getProjects,
  createProject,
  deleteProject,
  updateProject,
} from "@/actions/ProjectAction/projectAction";
import { unwrap } from "@/lib/api/api-response";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";
export const projectService = {
  list: (orgId: string) => unwrap(getProjects(orgId)),
  
  create: (orgId: string, input: CreateProjectInput) =>
    unwrap(createProject(orgId, input)),
  update: (orgId: string, projectId: string, input: UpdateProjectInput) =>
    unwrap(updateProject(orgId, projectId, input)),
  remove: (orgId: string, projectId: string) =>
    unwrap(deleteProject(orgId, projectId)),
};
