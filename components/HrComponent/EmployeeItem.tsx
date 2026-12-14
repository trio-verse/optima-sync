"use client";

import React from "react";
import {
  Mail,
  Phone,
  Briefcase,
  DollarSign,
  Clock,
  Trash2,
  Pencil,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Model } from "../ui/Model";
import EmployeeForm from "./EmployeeForm";
import type { Employee } from "@/types/workspace";

interface EmployeeItemProps {
  employee: Employee;
  orgId: string;
  onConfirmDelete: (employeeId: number, closeModal: () => void) => void;
  isDeleting?: boolean;
}

const EmployeeItem = ({
  employee,
  orgId,
  onConfirmDelete,
  isDeleting = false,
}: EmployeeItemProps) => {
  const hourlyRate = Number(employee.cost_per_hour ?? 0).toFixed(2);
  const hasHoursPerPoint =
    employee.houres_per_point !== null &&
    employee.houres_per_point !== undefined;

  return (
    <div className="flex flex-col justify-between bg-white w-full p-4 rounded-2xl border border-slate-200/80 shadow-sm hover:border-blue-300/80 hover:shadow-md transition-all">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 truncate">
              {employee.name}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
              <Briefcase className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate font-medium">
                {employee.position || "No Position"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <Model
              isbackDropClose={true}
              buttonText="Edit Employee"
              title="Edit Employee"
              triggerButton={
                <button
                  type="button"
                  disabled={isDeleting}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer disabled:opacity-50"
                  title="Edit Employee"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              }
            >
              {(closeModal) => (
                <EmployeeForm
                  orgId={orgId}
                  initialData={employee}
                  onSuccessClose={closeModal}
                />
              )}
            </Model>

            <Model
              isbackDropClose={!isDeleting}
              buttonText="Delete Employee"
              title="Delete Employee"
              triggerButton={
                <button
                  type="button"
                  disabled={isDeleting}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer disabled:opacity-50"
                  title="Delete Employee"
                >
                  {isDeleting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              }
            >
              {(closeModal) => (
                <div className="text-center py-2">
                  <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-6 h-6" />
                  </div>

                  <p className="text-sm text-slate-500 mb-6">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-slate-700">
                      &quot;{employee.name}&quot;
                    </span>
                    ? This action cannot be undone.
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={closeModal}
                      className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onConfirmDelete(employee.id, closeModal)}
                      className="w-1/2 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isDeleting && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      )}
                      Yes, Delete
                    </button>
                  </div>
                </div>
              )}
            </Model>
          </div>
        </div>

        <div className="space-y-1.5 py-2.5 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex items-center gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{employee.email}</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span dir="ltr" className="font-medium text-slate-700">
              {employee.phone || "N/A"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2.5 mt-1 border-t border-slate-100">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
          <DollarSign className="w-3.5 h-3.5 shrink-0" />
          <span>{hourlyRate} / hr</span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>
            {hasHoursPerPoint
              ? `${employee.houres_per_point} hrs / pt`
              : "No pts limit"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeItem;