// "use server";

// import { cookies } from "next/headers";
// import { revalidatePath } from "next/cache";
// import { api } from "@/lib/api/client";
// import { redirect } from "next/navigation";
// import { ApiResponse, Organization } from "@/types";

// export async function createOrganisationProfile(formData:Organization ): Promise<ApiResponse< Organization>> {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       return { success: false, message: "Unauthorized" };
//     }


//     const resdata = await api.post(`/organizations`, formData, {
//       token,
//     });

//     return {
//       success: true,
//       message: resdata?.data?.message ,
//       data: resdata?.data?.data || resdata?.data,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message:
//         error.data?.message ||
//         error.message ||
//         "Failed to create organisation profile.",
//       errors: error.data?.errors || null,
//     };
//   }
// }
 
// // export async function uploadInitialLogo(imageFile,orgId) {
// //   let targetRedirectUrl = null;
// //   try {
// //     const cookieStore = await cookies();
// //     const token = cookieStore.get("token")?.value;

// //     if (!token) {
// //       return { success: false, message: "Unauthorized" };
// //     }

// //   const targetOrgId = orgId ? String(orgId).trim() : null;
// //     if (!targetOrgId || targetOrgId === "null" || targetOrgId === "undefined") {
// //       return {
// //         success: false,
// //         message: "No Organisation ID provided.",

// //       };
// //     }


// //     const formData = new FormData();
// //     formData.append("logo", imageFile);

// //     const resdata = await api.post(`/organizations/${orgId}/logo`, formData, {
// //       token,
// //         headers: {
// //         "x-organization-id": targetOrgId, // إرسال الـ ID في الهيدر
// //       },
// //     });
// //   console.log("UPLOAD LOGO RESPONSE:##########",resdata);
// //     revalidatePath("/dashboard");
// //     targetRedirectUrl = `/${orgId}/dashboard`;
// //   } catch (error) {
// //     console.error("DEBUG uploadInitialLogo Error:", error);
// //     return {
// //       success: false,
// //       message:
// //         error.data?.message ||
// //         error.message ||
// //         "An error occurred while uploading the logo.",
// //     };
// //   }
// //   if (targetRedirectUrl) {
// //     redirect(targetRedirectUrl);
// //   }
// // }


// export async function uploadInitialLogo(
//   imageFile: File,
//   orgId: string
// ): Promise<ApiResponse<Organization>> {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       return {
//         success: false,
//         message: "Unauthorized",
//       };
//     }

//     const targetOrgId = String(orgId).trim();

//     if (
//       !targetOrgId ||
//       targetOrgId === "null" ||
//       targetOrgId === "undefined"
//     ) {
//       return {
//         success: false,
//         message: "No Organisation ID provided.",
//       };
//     }

//     if (!(imageFile instanceof File)) {
//       return {
//         success: false,
//         message: "Please provide a valid logo file.",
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
//       }
//     );

//     if (resdata.status >= 400) {
//       return {
//         success: false,
//         message:
//           resdata.data?.message || "Failed to upload organization logo.",
//       };
//     }

//     revalidatePath("/dashboard");

//     return {
//       success: true,
//       message: resdata?.data?.message,
//       data: resdata?.data?.data || resdata?.data,
//     };

//   } catch (error: unknown) {
//     const err = error as {
//       data?: {
//         message?: string;
//         errors?: Record<string, string[]>;
//       };
//       message?: string;
//     };

//     return {
//       success: false,
//       message:
//         err.data?.message ||
//         err.message ||
//         "An error occurred while uploading the logo.",
//       errors: err.data?.errors || null,
//     };
//   }
// }
