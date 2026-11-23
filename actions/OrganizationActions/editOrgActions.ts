// "use server";

// import { cookies } from "next/headers";
// import { revalidatePath } from "next/cache";
// import { api } from "@/lib/api/client";
// import {
//   ApiResponse,
//   Organization,
//   UploadOrganizationLogo,
// } from "@/types";

// /**
//  * تحديث معلومات بروفايل المنظمة
//  */
// export async function updateOrganisationProfile(
//   orgId: string,
//   formDataPayload: Organization,
// ): Promise<ApiResponse<Organization>> {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       return {
//         success: false,
//         message: "Unauthorized. Token not found.",
//       };
//     }

//     const targetOrgId = orgId ? String(orgId).trim() : null;
//     if (!targetOrgId || targetOrgId === "null" || targetOrgId === "undefined") {
//       return {
//         success: false,
//         message: "No Organisation ID provided.",
//       };
//     }

//     const resdata = await api.patch(
//       `/organizations/${targetOrgId}`,
//       formDataPayload,
//       {
//         token,
//         headers: {
//           "x-organization-id": targetOrgId,
//         },
//       },
//     );

//     revalidatePath("/dashboard/settings/profile");

//     return {
//       success: true,
//       data: resdata?.data?.data,
//     };
//   } catch (error) {
//     console.error("DEBUG updateOrganisationProfile Error:", error);

//     return {
//       success: false,
//       message:
//         error.data?.message ||
//         error.message ||
//         "Failed to update organisation profile.",
//       errors: error.data?.errors || null,
//     };
//   }
// }

// export async function updateOrganisationLogo(
//   orgId: string,
//   imageFile: File,
// ): Promise<ApiResponse<UploadOrganizationLogo>> {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       return {
//         success: false,
//         message: "Unauthorized. Token not found.",
//       };
//     }

//     const targetOrgId = orgId ? String(orgId).trim() : null;

//     if (!targetOrgId || targetOrgId === "null" || targetOrgId === "undefined") {
//       return {
//         success: false,
//         message: "No Organisation ID found.",
//       };
//     }

//     const formData = new FormData();
//     formData.append("logo", imageFile);

//     const resdata = await api.post(
//       `/organizations/${targetOrgId}/logo`,
//       formData,
//       {
//         token,
//         headers: {
//           "x-organization-id": targetOrgId,
//         },
//       },
//     );
//     console.log("UPDATE LOGO RESPONSE:", JSON.stringify(resdata, null, 2));
//     revalidatePath("/dashboard/settings/profile");

//     return {
//       success: true,
//       data: { logo: resdata?.data?.data?.logo_url },
//     };
//   } catch (error) {
//     console.error("DEBUG updateOrganisationLogo Error:", error);

//     return {
//       success: false,
//       message:
//         error.data?.message ||
//         error.message ||
//         "Failed to update organisation logo.",
//       errors: error.data?.errors || null,
//     };
//   }
// }
