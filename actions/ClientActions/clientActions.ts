"use server";

import { revalidatePath } from "next/cache";
import { http } from "@/lib/api/clientV2";
import type { Client, ClientFilters, CreateClientInput } from "@/types/crm";
import type { PaginationMeta } from "@/types/api";

function sanitizeClientPayload(raw: Record<string, any>): Record<string, any> {
  const payload: Record<string, any> = {};

  const stringFields = [
    "name",
    "email",
    "phone",
    "whatsapp",
    "address",
    "notes",
    "website",
    "facebook",
    "instagram",
    "client_type",
  ];

  stringFields.forEach((key) => {
    if (
      raw[key] !== undefined &&
      raw[key] !== null &&
      String(raw[key]).trim() !== ""
    ) {
      payload[key] = String(raw[key]).trim();
    }
  });

  if (!payload.client_type && raw.type && String(raw.type).trim() !== "") {
    payload.client_type = String(raw.type).trim();
  }

  const numericFields = ["city_id", "industry_id", "organization_id"];
  numericFields.forEach((key) => {
    const val = raw[key];
    if (
      val !== undefined &&
      val !== null &&
      val !== "" &&
      !Number.isNaN(Number(val))
    ) {
      payload[key] = Number(val);
    }
  });

  return payload;
}

function buildQueryString(params: Record<string, string | number>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    sp.set(key, String(value));
  });
  const str = sp.toString();
  return str ? `?${str}` : "";
}

export async function getClients(
  options: ClientFilters = {},
  orgId?: string,
): Promise<{
  success: boolean;
  message: string;
  data: Client[];
  meta: PaginationMeta;
}> {
  if (!orgId) {
    return {
      success: false,
      message: "Organization ID is missing.",
      data: [],
      meta: {},
    };
  }

  const {
    city_id,
    industry_id,
    client_type,
    name,
    contact_info,
    page,
    perPage,
  } = options;

  const queryParams: Record<string, string | number> = {
    organization_id: orgId,
  };

  if (page) queryParams.page = Number(page);
  if (perPage) queryParams.per_page = Number(perPage);
  if (city_id) queryParams.city_id = Number(city_id);
  if (industry_id) queryParams.industry_id = Number(industry_id);
  if (client_type?.trim()) queryParams.client_type = client_type.trim();
  if (name?.trim()) queryParams["search[name]"] = name.trim();
  if (contact_info?.trim()) {
    queryParams["search[contact_info]"] = contact_info.trim();
  }

  const qs = buildQueryString(queryParams);
  const res = await http<any>(`/clients${qs}`, {
    method: "GET",
    headers: { "X-Organization-ID": orgId },
  });

  if (!res.success) {
    console.error("DEBUG getClients Error:", res);
    return {
      success: false,
      message: res.error || "An error occurred while fetching clients.",
      data: [],
      meta: {},
    };
  }

  const listData = Array.isArray(res.data?.data)
    ? res.data.data
    : Array.isArray(res.data)
      ? res.data
      : [];

  return {
    success: true,
    message: "Clients data fetched successfully.",
    data: listData,
    meta: res.data?.meta || {},
  };
}

export async function createClient(
  formDataPayload: CreateClientInput,
  orgId?: string,
): Promise<{ success: boolean; message: string; data: Client | null }> {
  if (!orgId) {
    return {
      success: false,
      message: "Organization ID is missing.",
      data: null,
    };
  }

  const cleanedPayload = sanitizeClientPayload(formDataPayload);
  const payload = {
    ...cleanedPayload,
    organization_id: Number(orgId),
  };

  const res = await http<any>("/clients", {
    method: "POST",
    headers: { "X-Organization-ID": orgId },
    body: payload,
  });

  if (!res.success) {
    console.error("DEBUG createClient Error:", res);
    return {
      success: false,
      message: res.error || "An error occurred while creating the client.",
      data: null,
    };
  }

  revalidatePath(`/${orgId}/dashboard/clients`);

  return {
    success: true,
    message: res.data?.message || "The client was created successfully",
    data: res.data?.data ?? res.data ?? null,
  };
}

export async function updateClient(
  id: number,
  formDataPayload: Partial<Client> & Record<string, any>,
  orgId?: string,
): Promise<{
  success: boolean;
  message: string;
  data: Client | null;
  errors?: Record<string, string[] | string> | null;
}> {
  if (!orgId) {
    return {
      success: false,
      message: "Organization ID is missing.",
      data: null,
    };
  }

  const cleanedPayload = sanitizeClientPayload(formDataPayload);
  const payload = {
    ...cleanedPayload,
    organization_id: Number(orgId),
  };

  const res = await http<any>(`/clients/${id}`, {
    method: "PATCH",
    headers: { "X-Organization-ID": orgId },
    body: payload,
  });

  if (!res.success) {
    console.error("DEBUG updateClient Error:", res);
    const details = res.details as Record<string, any> | undefined;
    return {
      success: false,
      data: null,
      message: res.error || "An error occurred while updating the client.",
      errors: details?.errors || null,
    };
  }

  revalidatePath(`/${orgId}/dashboard/clients`);

  return {
    success: true,
    message: res.data?.message || "Client updated successfully",
    data: res.data?.data ?? res.data ?? null,
  };
}

export async function deleteClient(
  id: number,
  orgId?: string,
): Promise<{ success: boolean; message: string; data?: Client | null }> {
  if (!orgId) {
    return {
      success: false,
      message: "Organization ID is missing.",
      data: null,
    };
  }

  const res = await http<any>(`/clients/${id}`, {
    method: "DELETE",
    headers: { "X-Organization-ID": orgId },
  });

  if (!res.success) {
    console.error("DEBUG deleteClient Error:", res);
    return {
      success: false,
      data: null,
      message: res.error || "An error occurred while deleting the client.",
    };
  }

  revalidatePath(`/${orgId}/dashboard/clients`);

  return {
    success: true,
    message: res.data?.message || "Client deleted successfully",
    data: res.data?.data ?? res.data ?? null,
  };
}