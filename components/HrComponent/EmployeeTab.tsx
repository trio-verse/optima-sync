"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import EmployeeItem from "./EmployeeItem";
import EmployeeForm from "./EmployeeForm";
import { Model } from "../ui/Model";
import type { Employee } from "@/types/workspace";
import { useEmployees, useDeleteEmployee } from "@/hooks/HrState/useEmployees";

interface EmployeeListProps {
  orgId: string;
}

const EmployeeList = ({ orgId }: EmployeeListProps) => {
  const {
    data: rawEmployees,
    isPending: isLoading,
    isError,
    error,
  } = useEmployees(orgId);

  const deleteEmployeeMutation = useDeleteEmployee(orgId);

  const employees: Employee[] = Array.isArray(rawEmployees)
    ? rawEmployees
    : Array.isArray((rawEmployees as any)?.data)
      ? (rawEmployees as any).data
      : [];

  const handleConfirmDelete = (employeeId: number, closeModal: () => void) => {
    deleteEmployeeMutation.mutate(employeeId, {
      onSuccess: () => {
        closeModal();
      },
      onError: (err: any) => {
        alert(err?.message || "Failed to delete employee");
      },
    });
  };

  if (isError) {
    console.log("Employee fetch error:", error);
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-2xl text-center text-sm text-red-600 font-medium">
        {(error as any)?.message || "Failed to load employees."}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-14">
        <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
        <span className="ml-2 text-sm text-slate-500 font-medium">
          Loading Employees...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Employees Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage team members, roles, hourly costs, and point estimates.
          </p>
        </div>

        <Model
          isbackDropClose={true}
          buttonText="Add Employee"
          title="Add New Employee"
        >
          {(closeModal) => (
            <EmployeeForm orgId={orgId} onSuccessClose={closeModal} />
          )}
        </Model>
      </div>

      {employees.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center shadow-sm">
          <p className="text-sm font-semibold text-slate-700">
            No employees yet. Click Add Employee to add your first team member.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map((employee) => (
            <EmployeeItem
              key={employee.id}
              employee={employee}
              orgId={orgId}
              onConfirmDelete={handleConfirmDelete}
              isDeleting={
                deleteEmployeeMutation.isPending &&
                Number(deleteEmployeeMutation.variables) === Number(employee.id)
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
