"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { api } from "@/lib/api/client";
import { ApiResponse, Organization, OrganizationRequest, UploadOrganizationLogo } from "@/types";

export async function createOrganization(
  formData: OrganizationRequest,
): Promise<ApiResponse<Organization>> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return { success: false, message: "Unauthorized" };
    }

    const resdata = await api.post(`/organizations`, formData, {
      token,
    });

    return {
      success: true,
      message: resdata?.data?.message,
      data: resdata?.data?.data || resdata?.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.data?.message ||
        error.message ||
        "Failed to create organisation profile.",
      errors: error.data?.errors || null,
    };
  }
}

export async function uploadInitialLogo(
  imageFile: File,
  orgId: string,
): Promise<ApiResponse<UploadOrganizationLogo>> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    if (!(imageFile instanceof File)) {
      return {
        success: false,
        message: "Please provide a valid logo file.",
      };
    }

    const formData = new FormData();
    formData.append("logo", imageFile);

    const resdata = await api.post(
      `/organizations/${orgId}/logo`,
      formData,
      {
        token,
        headers: {
          "x-organization-id": orgId,
        },
      },
    );
     const logoUrl = resdata.data?.data?.logo_url;

    if (!logoUrl) {
      return {
        success: false,
        message: "Logo uploaded but no logo URL was returned.",
      };
    }


    revalidatePath("/dashboard");

    return {
      success: true,
      message: resdata?.data?.message,
      data: resdata?.data?.data || resdata?.data,
    };
  } catch (error: unknown) {
    const err = error as {
      data?: {
        message?: string;
        errors?: Record<string, string[]>;
      };
      message?: string;
    };

    return {
      success: false,
      message:
        err.data?.message ||
        err.message ||
        "An error occurred while uploading the logo.",
      errors: err.data?.errors || null,
    };
  }
}

export async function updateOrganization(
  orgId: string,
  formDataPayload: OrganizationRequest,
): Promise<ApiResponse<Organization>> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return {
        success: false,
        message: "Unauthorized. Token not found.",
      };
    }

    const targetOrgId = orgId ? String(orgId).trim() : null;
    if (!targetOrgId || targetOrgId === "null" || targetOrgId === "undefined") {
      return {
        success: false,
        message: "No Organisation ID provided.",
      };
    }

    const resdata = await api.patch(
      `/organizations/${targetOrgId}`,
      formDataPayload,
      {
        token,
        headers: {
          "x-organization-id": targetOrgId,
        },
      },
    );

    revalidatePath("/dashboard/settings/profile");

    return {
      success: true,
      data: resdata?.data?.data,
    };
  } catch (error) {
    console.error("DEBUG updateOrganisationProfile Error:", error);

    return {
      success: false,
      message:
        error.data?.message ||
        error.message ||
        "Failed to update organisation profile.",
      errors: error.data?.errors || null,
    };
  }
}


export async function getOrganizationById(
  orgId: string,
): Promise<ApiResponse<Organization>> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return { success: false, message: "Unauthorized" };
    }

    const resdata = await api.get(`/organizations/${orgId}`, {
      token,
      headers: {
        "x-organization-id": orgId,
      },
      cache: "no-store",
    });
    // console.log("@@@@@@@@@@@@@", resdata);

    return {
      success: true,
      data: resdata?.data?.data || null,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.data?.message ||
        error.message ||
        "Failed to fetch organisation details.",
      data: null,
    };
  }
}

export async function getOrganizationLogo(
  orgId: string,
): Promise<ApiResponse<UploadOrganizationLogo>> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return { success: false, message: "Unauthorized" };
    }

    const resdata = await api.get(`/organizations/${orgId}`, {
      token,
      headers: {
        "x-organization-id": orgId,
      },
      cache: "no-store",
    });

    const orgData = resdata?.data?.data || resdata?.data;
    const rawLogo =
      orgData?.logo_url || orgData?.logo || orgData?.logo_path || null;

    if (!rawLogo) {
      return {
        success: true,
        message: "No logo set yet",
        data: {
          logo_url: resdata?.data?.data?.logo_url,
        },
      };
    }

    const fullLogoUrl = rawLogo.startsWith("/")
      ? `https://optima.trio-verse.com${rawLogo}`
      : rawLogo;

    return {
      success: true,
      message: "Logo fetched successfully",
      data: {
        logo_url: fullLogoUrl,
      },
    };
  } catch (error) {
    console.error("DEBUG getOrganisationLogo Error:", error);
    return {
      success: false,
      message:
        error.data?.message ||
        error.message ||
        "An error occurred while fetching organisation logo.",
      data: {
        logo_url: null,
      },
    };
  }
}

export async function getMyOrganisations() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return {
                success: false,
                message: "Unauthorized",
                data: []
            };
        }

        const resdata = await api.get("/organizations/myOrgs", {
            token,
            cache: "no-store",
        });

        return {
            success: true,
            data: resdata?.data?.data || [],
        };
    } catch (error) {
        console.error("DEBUG getMyOrganisations Error:", error);
        return {
            success: false,
            message: error.data?.message ||
                error.message ||
                "Failed to fetch organisations.",
            data: [],
        };
    }
}
