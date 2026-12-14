import {
  sendProjectRequest,
  generateProjectToken,
  freezeProjectVersion,
  type CreateProjectRequestBody,
} from "@/actions/ProjectAction/publicProjectActions";
import { unwrap } from "@/lib/api/api-response";

export const projectRequestService = {
  sendRequest: (
    token: string,
    orgId: string,
    bodyData: CreateProjectRequestBody,
  ) => unwrap(sendProjectRequest(token, orgId, bodyData)),

  generateToken: (orgId: string, token?: string) =>
    unwrap(generateProjectToken(orgId, token)),

  freezeVersion: (orgId: string, versionId: number) =>
    unwrap(freezeProjectVersion(orgId, versionId)),
};