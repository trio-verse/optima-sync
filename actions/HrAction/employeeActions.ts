"use server";

import type {
  Employee,
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "@/types/workspace";
import { http } from "@/lib/api/clientV2";
import type { ApiResponse } from "@/lib/api/api-response";

function insureOrgId(orgId: string) {
  if (!orgId) {
    return {
      success: false as const,
      status: 400,
      error: "Organization ID is missing.",
    };
  }
  return undefined;
}

export async function getEmployees(
  orgId: string,
): Promise<ApiResponse<Employee[]>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<Employee[]>("/hr/employees", {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId 
    },
  });
}

export async function getEmployeeById(
  employeeId: number,
  orgId: string,
): Promise<ApiResponse<Employee>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<Employee>(`/hr/employees/${employeeId}`, {
    method: "GET",
    headers: {
      "X-Organization-ID": orgId 
    },
  });
}

export async function createEmployee(
  orgId: string,
  employeeData: CreateEmployeeInput,
): Promise<ApiResponse<Employee>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  const body: Record<string, unknown> = {
    name: employeeData.name,
    email: employeeData.email,
    phone: employeeData.phone,
    position: employeeData.position,
    cost_per_hour: Number(employeeData.cost_per_hour),
  };

  if (
    employeeData.houres_per_point !== undefined &&
    employeeData.houres_per_point !== null
  ) {
    body.houres_per_point = Number(employeeData.houres_per_point);
  }

  return http<Employee>("/hr/employees", {
    method: "POST",
    headers: {
      "X-Organization-ID": orgId 
    },
    body,
  });
}

export async function updateEmployee(
  employeeId: number,
  orgId: string,
  employeeData: UpdateEmployeeInput,
): Promise<ApiResponse<Employee>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  const body: Record<string, unknown> = {};

  if (employeeData.name !== undefined) body.name = employeeData.name;
  if (employeeData.email !== undefined) body.email = employeeData.email;
  if (employeeData.phone !== undefined) body.phone = employeeData.phone;
  if (employeeData.position !== undefined)
    body.position = employeeData.position;
  if (employeeData.cost_per_hour !== undefined) {
    body.cost_per_hour = Number(employeeData.cost_per_hour);
  }
  if (employeeData.houres_per_point !== undefined) {
    body.houres_per_point =
      employeeData.houres_per_point === null
        ? null
        : Number(employeeData.houres_per_point);
  }

  return http<Employee>(`/hr/employees/${employeeId}`, {
    method: "PATCH",
    headers: {
     "X-Organization-ID": orgId 
    },
    body,
  });
}

export async function deleteEmployee(
  employeeId: number,
  orgId: string,
): Promise<ApiResponse<void>> {
  const invalidOrg = insureOrgId(orgId);
  if (invalidOrg) return invalidOrg;

  return http<void>(`/hr/employees/${employeeId}`, {
    method: "DELETE",
    headers: {
      "X-Organization-ID": orgId 
    },
  });
}
