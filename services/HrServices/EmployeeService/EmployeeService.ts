import {
  createEmployee,
  deleteEmployee,
  getEmployeeById,
  getEmployees,
  updateEmployee,
} from "@/actions/HrAction/employeeActions";
import { unwrap } from "@/lib/api/api-response";
import type { CreateEmployeeInput, UpdateEmployeeInput } from "@/types/workspace";

export const EmployeeService = {
  list: (orgId: string) => unwrap(getEmployees(orgId)),
  getById: (employeeId: number, orgId: string) =>
    unwrap(getEmployeeById(employeeId, orgId)),
  create: (orgId: string, employeeData: CreateEmployeeInput) =>
    unwrap(createEmployee(orgId, employeeData)),
  update: (
    employeeId: number,
    orgId: string,
    employeeData: UpdateEmployeeInput,
  ) => unwrap(updateEmployee(employeeId, orgId, employeeData)),
  remove: (employeeId: number, orgId: string) =>
    unwrap(deleteEmployee(employeeId, orgId)),
};