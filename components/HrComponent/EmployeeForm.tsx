"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import type { Employee } from "@/types/workspace";
import {
  useCreateEmployee,
  useUpdateEmployee,
} from "@/hooks/HrState/useEmployees";

export interface EmployeeFormInput {
  name: string;
  email: string;
  phone: string;
  position: string;
  cost_per_hour: number;
  houres_per_point?: number | null;
}

interface EmployeeFormProps {
  onSuccessClose: () => void;
  initialData?: Employee | null;
  orgId: string;
}

export default function EmployeeForm({
  onSuccessClose,
  initialData = null,
  orgId,
}: EmployeeFormProps) {
  const createEmployeeMutation = useCreateEmployee(orgId);
  const updateEmployeeMutation = useUpdateEmployee(orgId);

  const [formData, setFormData] = useState({
    name: initialData?.name ?? "",
    email: initialData?.email ?? "",
    phone: initialData?.phone ?? "",
    position: initialData?.position ?? "",
    cost_per_hour:
      initialData?.cost_per_hour !== undefined &&
      initialData?.cost_per_hour !== null
        ? String(initialData.cost_per_hour)
        : "",
    houres_per_point:
      initialData?.houres_per_point !== undefined &&
      initialData?.houres_per_point !== null
        ? String(initialData.houres_per_point)
        : "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const isSubmitting =
    createEmployeeMutation.isPending || updateEmployeeMutation.isPending;

  const handleChange = (name: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const parsedCostPerHour = Number(formData.cost_per_hour);
    const trimmedHoursPerPoint = formData.houres_per_point.trim();
    const parsedHoursPerPoint =
      trimmedHoursPerPoint === "" ? null : Number(trimmedHoursPerPoint);

    const payload: EmployeeFormInput = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      position: formData.position.trim(),
      cost_per_hour: Number.isNaN(parsedCostPerHour) ? 0 : parsedCostPerHour,
      houres_per_point:
        parsedHoursPerPoint !== null && Number.isNaN(parsedHoursPerPoint)
          ? null
          : parsedHoursPerPoint,
    };

    if (initialData?.id) {
      updateEmployeeMutation.mutate(
        {
          employeeId: Number(initialData.id),
          input: payload,
        },
        {
          onSuccess: () => {
            onSuccessClose();
          },
          onError: (err: any) => {
            setErrorMessage(err?.message || "Failed to update employee.");
          },
        },
      );
      return;
    }

    createEmployeeMutation.mutate(payload, {
      onSuccess: () => {
        onSuccessClose();
      },
      onError: (err: any) => {
        setErrorMessage(err?.message || "Failed to create employee.");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      {errorMessage && (
        <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
          {errorMessage}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-700">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="e.g. Ahmad Al-Khatib"
          maxLength={255}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="e.g. ahmad@optimasync.com"
            maxLength={255}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="e.g. 09923393933"
            maxLength={20}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-700">Position</label>
        <input
          type="text"
          name="position"
          value={formData.position}
          onChange={(e) => handleChange("position", e.target.value)}
          placeholder="e.g. Full-Stack Developer"
          maxLength={255}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700">
            Cost Per Hour
          </label>
          <input
            type="number"
            name="cost_per_hour"
            step="0.01"
            min="0"
            value={formData.cost_per_hour}
            onChange={(e) => handleChange("cost_per_hour", e.target.value)}
            placeholder="e.g. 7"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700">
            Hours Per Point{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            type="number"
            name="houres_per_point"
            min="1"
            value={formData.houres_per_point}
            onChange={(e) => handleChange("houres_per_point", e.target.value)}
            placeholder="Optional (min 1)"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100 mt-1">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSuccessClose}
          className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {initialData ? "Save Changes" : "Create Employee"}
        </button>
      </div>
    </form>
  );
}