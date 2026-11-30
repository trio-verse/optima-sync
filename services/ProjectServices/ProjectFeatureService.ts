import {
  getProjectFeatures,
  createProjectFeature,
  updateProjectFeature,
  deleteProjectFeature,
  updateProjectFeatureStatus,
} from "@/actions/ProjectAction/featureActions"; // عدّل المسار حسب مكان ملف الأكشن
import { unwrap } from "@/lib/api/api-response";
import type {
  CreateFeatureInput,
  UpdateFeatureInput,
  FeatureStatus,
} from "@/types/project";

export const projectFeatureService = {
  list: (orgId: string, projectId: number) =>
    unwrap(getProjectFeatures(projectId, orgId)),

  create: (
    orgId: string,
    projectId: number,
    featureData: CreateFeatureInput,
  ) => unwrap(createProjectFeature(projectId, orgId, featureData)),

  update: (
    orgId: string,
    projectId: number,
    featureId: number,
    featureData: UpdateFeatureInput,
  ) => unwrap(updateProjectFeature(projectId, featureId, orgId, featureData)),

  remove: (orgId: string, projectId: number, featureId: number) =>
    unwrap(deleteProjectFeature(projectId, featureId, orgId)),

  updateStatus: (
    orgId: string,
    projectId: number,
    featureId: number,
    status: FeatureStatus,
  ) => unwrap(updateProjectFeatureStatus(projectId, featureId, orgId, status)),
};