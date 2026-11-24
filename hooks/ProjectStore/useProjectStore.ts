import {useMutation ,useQueryClient , useQuery } from "@tanstack/react-query";
import { createProject, getProjects } from "@/actions/projectAction";
import { Project } from "@/types/project";
export default function useProjectStore(orgId:string,projectId:string){
    const queryClient=useQueryClient();
    const querykey = ["project",orgId,projectId];
    const getQuery=useQuery({
        queryKey:querykey,
        queryFn:async ()=>{
            (await getProjects(orgId)).data
        }
    })
    // const createProjectMutation = useMutation({
    //     mutationFn:async(formdata:Project)=>{
    //         (await createProject(orgId, formdata)).data
    //     },
    //     onSuccess:()=>{

    //     }
    // })
      const createProjectMutation = useMutation({
        mutationFn: async (data: Project) =>
          (await createProject(orgId, data)).data,
        onSuccess: (createdProject: Project) => {
          queryClient.setQueryData<Project[]>(queryKey, (tasks = []) => [
            createdProject,
            ...tasks,
          ]);
        },
      });
}