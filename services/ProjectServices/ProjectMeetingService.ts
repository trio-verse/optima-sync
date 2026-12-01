import {
  createProjectMeeting,
  deleteProjectMeeting,
  getProjectMeetings,
  updateProjectMeeting,
} from "@/actions/ProjectAction/meetingActions";
import { unwrap } from "@/lib/api/api-response";
import { CreateMeetingInput, UpdateMeetingInput } from "@/types/project";
export const ProjectMeetingService = {
  list: (projectId: number, orgId: string) =>
    unwrap(getProjectMeetings(projectId, orgId)),
  create: (projectId: number, orgId: string, input: CreateMeetingInput) =>
    unwrap(createProjectMeeting(projectId, orgId, input)),
  update: (
    projectId: number,
    orgId: string,
    meetingId: number,
    input: UpdateMeetingInput,
  ) => unwrap(updateProjectMeeting(projectId, meetingId, orgId, input)),
  remove: (projectId: number, meetingId: number, orgId: string) =>
    unwrap(deleteProjectMeeting(projectId, meetingId, orgId)),
};
