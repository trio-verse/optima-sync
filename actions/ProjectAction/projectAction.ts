"use server";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";

import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";
function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false,
      status: 400,
      error: "Organaization Id is mising",
    };
  }
}

export async function createProject(
  orgId: string,
  formData: CreateProjectInput,
): Promise<ApiResponse<Project>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;
  if (!("clientId" in formData)) {
    return {
      success: false,
      status: 400,
      error: "Please select a valid client . ",
    };
  }
  return http<Project>("/projects", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId,
    },
    body: 
      formData
    ,
  });
}

// export async function createProject(orgId:string, formData:CreateProjectInput):Promise<{ success: boolean; message?: string; data?: Project }> {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//         return { success: false, message: "Unauthorized" };
//     }

//     if (!orgId) {
//         return { success: false, message: "Organization ID is missing." };
//     }

// if (!("clientId" in formData)) {
//         return { success: false, message: "Please select a valid client." };
//     }

//     try {
//         const response = await api.post(
//             "/projects",
//             {
//                 client_id: Number((formData as any).clientId),
//                 title: formData.title,
//                 description: formData.description,
//                 start_date: (formData as any).startDate,
//                 end_date:(formData as any).endDate,
//                 duration: formData.duration || undefined,
//                 sub_total: (formData as any).subTotal ? Number((formData as any).subTotal) : undefined,
//                 profit_percentage:(formData as any).profitPercentage? Number((formData as any).profitPercentage) : undefined,
//                 total_amount: (formData as any).totalAmount ? Number((formData as any).totalAmount) : undefined,
//             },
//             {
//                 token,
//                 headers: {
//                     "X-Organization-ID": orgId,
//                 },
//             }
//         );
//         return {
//             success: true,
//             data: response.data.data
//         };
//     } catch (error:any) {
//         console.error("createProject validation error:", error.response?.data);
//         return {
//             success: false,
//             message: error.response?.data?.message || error.data?.message || "Failed to create project",
//         };
//     }
// }

export async function updateProject(
  orgId: string,
  projectId: string,
  formData: UpdateProjectInput,
): Promise<ApiResponse<Project>> {
  const invalideOrgId = insureOrgId(orgId);
  if (invalideOrgId) return invalideOrgId;

  return http<Project>(`/projects/${projectId}`, {
    method: "UPDATE",
    headers: {
      "X-Organaization-ID": orgId,
    },
    body:formData
  });
}

// export async function updateProject(
//   orgId: string,
//   projectId: string,
//   formData: UpdateProjectInput,
// ): Promise<{ success: boolean; message?: string; data?: Project }> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("token")?.value;

//   if (!token) {
//     return {
//       success: false,
//       message: "Unauthorized",
//     };
//   }

//   if (!orgId) {
//     return {
//       success: false,
//       message: "Organization ID is missing.",
//     };
//   }
//   try {
//     const response = await api.patch(
//       `/projects/${projectId}`,
//       {
//         title: formData.title,
//         description: formData.description,
//         status: formData.status,
//         start_date: (formData as any).startDate || undefined,
//         end_date: (formData as any).endDate || undefined,
//         duration: (formData as any).duration || undefined,
//         sub_total: (formData as any).subTotal,
//         profit_percentage: (formData as any).profitPercentage,
//         total_amount: (formData as any).totalAmount,
//         client_name: (formData as any).clientName,
//         client_email: (formData as any).clientEmail,
//       },
//       {
//         token,
//         headers: {
//           "X-Organization-ID": orgId,
//         },
//       },
//     );

//     return {
//       success: true,
//       data: response.data.data,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message:
//         error.response?.data?.message ||
//         error.data?.message ||
//         "Failed to update project",
//     };
//   }
// }

export async function getProjects(
  orgId: string,
): Promise<ApiResponse<Project[]>> {
  const invalideOrgId = insureOrgId(orgId);
  if (invalideOrgId) return invalideOrgId;
  return http<Project[]>("/projects", {
    method: "GET",
    headers: {
      "X-Organaization-ID": orgId,
    },
  });
}

// export async function getProjects(
//   orgId: string,
// ): Promise<{ success: boolean; message?: string; data?: Project[] }> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("token")?.value;

//   if (!token) {
//     return {
//       success: false,
//       message: "Unauthorized",
//     };
//   }

//   if (!orgId) {
//     return {
//       success: false,
//       message: "Organization ID is missing.",
//     };
//   }

//   try {
//     const response = await api.get("/projects", {
//       token,
//       headers: {
//         "X-Organization-ID": orgId,
//       },
//     });

//     return {
//       success: true,
//       data: response.data.data,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message:
//         error.response?.data?.message ||
//         error.data?.message ||
//         "Failed to fetch projects",
//     };
//   }
// }
export async function deleteProject(
  orgId: string,
  projectId: string,
): Promise<ApiResponse<void>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;
  return http<void>(`/projects/${projectId}`, {
    method: "DELETE",
    headers: {
      "X-Organization-ID": orgId,
    },
  });
}
// export async function deleteProject(
//   orgId: string,
//   projectId: string,
// ): Promise<{ success: boolean; message?: string; data?: any }> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("token")?.value;

//   if (!token) {
//     return {
//       success: false,
//       message: "Unauthorized",
//     };
//   }

//   if (!orgId) {
//     return {
//       success: false,
//       message: "Organization ID is missing.",
//     };
//   }
//   try {
//     const response = await api.delete(`/projects/${projectId}`, {
//       token,
//       headers: {
//         "X-Organization-ID": orgId,
//       },
//     });

//     return {
//       success: true,
//       data: response.data,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message:
//         error.response?.data?.message ||
//         error.data?.message ||
//         "Server error while deleting project",
//     };
//   }
// }
