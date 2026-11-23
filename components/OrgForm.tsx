"use client";

import { useRouter } from "next/navigation";
import useOrganizatoinStore from "@/hooks/OrganizationState/useOrganization";
import {
  OrganizationFormValues,
  organizationSchema,
} from "@/lib/validations/organizationSchema";
import { Organization } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface OrgFormProps {
  initialData?: Organization;
  onSuccessClose?: () => void;
}

const OrgForm = ({ initialData, onSuccessClose }: OrgFormProps) => {
  const router = useRouter();

  const isEditMode = Boolean(initialData?.id);
  const orgId = initialData?.id?.toString() ?? "";

  const {
    isAdding,
    isUpdate,
    updateOrganizationAsync,
    createOrganizationAsync,
  } = useOrganizatoinStore(orgId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      email: initialData?.email ?? "",
      phone: initialData?.phone_number ?? "",
      address: initialData?.address ?? "",
      description: initialData?.description ?? "",
    },
  });

  const isSubmitting = isAdding || isUpdate;

  const handleOrganizationSubmit = async (data: OrganizationFormValues) => {
    try {
      if (isEditMode) {
        await updateOrganizationAsync(data);
        onSuccessClose?.();
        return;
      }

      const createdOrganization = await createOrganizationAsync(data);

      if (createdOrganization?.id) {
        router.push(`/${createdOrganization.id}/upload-logo`);
      }
    } catch (error) {
      console.error("Organization operation failed:", error);
    }
  };

  return (
    <div className="w-full p-2">
      <form
        onSubmit={handleSubmit(handleOrganizationSubmit)}
        className="flex flex-col w-full space-y-3"
      >
        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">
            Name:
          </label>
          <input
            type="text"
            {...register("name")}
            placeholder="e.g. trioverse"
            className="w-full border p-2.5 rounded-xl text-base focus:outline-none bg-white"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="trioverse@example.com"
            className="w-full border p-2.5 rounded-xl text-base focus:outline-none bg-white"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="+963 999 999 999"
            className="w-full border p-2.5 rounded-xl text-base focus:outline-none bg-white"
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">
            Address
          </label>
          <input
            type="text"
            {...register("address")}
            placeholder="Syria As_Suwayda"
            className="w-full border p-2.5 rounded-xl text-base focus:outline-none bg-white"
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-700 mb-1">
            Description
          </label>
          <textarea
            {...register("description")}
            rows={3}
            placeholder="This organization provides software solutions."
            className="w-full border p-2.5 rounded-xl text-base focus:outline-none bg-white resize-none"
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-blue-600 text-white p-2.5 font-semibold disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : isEditMode
              ? "Update Organization"
              : "Continue"}
        </button>
      </form>
    </div>
  );
};

export default OrgForm;
