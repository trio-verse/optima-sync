import {useMutation ,useQueryClient , useQuery } from "@tanstack/react-query";
import { projectService } from '@/services/ProjectServices/ProjectService';
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";

export const projectkeys={
  all: ["project"] as const,
  byOrg:(orgId:string)=>[...projectkeys.all,orgId] as const,
  list:(orgId:string)=>[...projectkeys.byOrg(orgId),"list"] as const
}

export function useProjects(orgId:string){
  return useQuery({
    queryKey : projectkeys.list(orgId),
    queryFn:()=>projectService.list(orgId),
    enabled:Boolean(orgId)
  })
}
export function useCreateProject(orgId:string){
  const qc = useQueryClient();
  return useMutation({
    mutationFn:(input:CreateProjectInput)=> projectService.create(orgId,input),
    onSuccess:()=>{
      qc.invalidateQueries({queryKey:projectkeys.byOrg(orgId)});
    }
  })
}
export function useUpdateProject(orgId:string){
  const qc=useQueryClient();
  return useMutation({
    mutationFn:({input,projectId}:{input:UpdateProjectInput, projectId:string})=>projectService.update(orgId,projectId,input),
    onSuccess:()=>{
      qc.invalidateQueries({queryKey:projectkeys.byOrg(orgId)})
    }
  })
}

export function useDeleteProject(orgId: string) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (projectId: string) => projectService.remove(orgId, projectId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: projectkeys.byOrg(orgId) });
    },
  });
}