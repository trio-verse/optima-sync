import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { EmployeeService } from "@/services/HrServices/EmployeeService/EmployeeService";
import type { CreateEmployeeInput, UpdateEmployeeInput } from "@/types/workspace";

export const EmployeeKeys = {
  all: ["employees"] as const,
  byOrg: (orgId: string) => [...EmployeeKeys.all, orgId] as const,
  list: (orgId: string) => [...EmployeeKeys.byOrg(orgId), "list"] as const,
  detail: (orgId: string, employeeId: number) =>
    [...EmployeeKeys.byOrg(orgId), "detail", employeeId] as const,
};

export function useEmployees(orgId: string) {
  return useQuery({
    queryKey: EmployeeKeys.list(orgId),
    queryFn: () => EmployeeService.list(orgId),
    enabled: Boolean(orgId),
  });
}

export function useEmployee(orgId: string, employeeId: number) {
  return useQuery({
    queryKey: EmployeeKeys.detail(orgId, employeeId),
    queryFn: () => EmployeeService.getById(employeeId, orgId),
    enabled: Boolean(orgId) && Boolean(employeeId),
  });
}

export function useCreateEmployee(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateEmployeeInput) =>
      EmployeeService.create(orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: EmployeeKeys.byOrg(orgId),
      });
    },
  });
}

export function useUpdateEmployee(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      employeeId,
      input,
    }: {
      employeeId: number;
      input: UpdateEmployeeInput;
    }) => EmployeeService.update(employeeId, orgId, input),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: EmployeeKeys.byOrg(orgId),
      });
    },
  });
}

export function useDeleteEmployee(orgId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (employeeId: number) =>
      EmployeeService.remove(employeeId, orgId),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: EmployeeKeys.byOrg(orgId),
      });
    },
  });
}