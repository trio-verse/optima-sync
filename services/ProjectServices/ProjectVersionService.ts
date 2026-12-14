import {
  deleteVersion,
  freezeVersion,
  getVersionById,
  getVersions,
  updateVersion,
} from "@/actions/ProjectAction/versionActions";
import { unwrap } from "@/lib/api/api-response";

export const ProjectVersionService = {
  list: (projectId: number, orgId: string) =>
    unwrap(getVersions(projectId, orgId)),
  getById: (projectId: number, versionId: number, orgId: string) =>
    unwrap(getVersionById(projectId, versionId, orgId)),
  update: (
    projectId: number,
    versionId: number,
    orgId: string,
    input: Record<string, any>,
  ) => unwrap(updateVersion(projectId, versionId, orgId, input)),
  freeze: (projectId: number, versionId: number, orgId: string) =>
    unwrap(freezeVersion(projectId, versionId, orgId)),
  remove: (projectId: number, versionId: number, orgId: string) =>
    unwrap(deleteVersion(projectId, versionId, orgId)),
};