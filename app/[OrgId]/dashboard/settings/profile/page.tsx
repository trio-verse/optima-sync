"use client";

import { use, useState } from "react";
import useOrganizatoinStore from "@/hooks/OrganizationState/useOrganization";
import { OrganizationRequest } from "@/types";
import LogoUploader from "@/components/OrgComponent/LogoUploader";
import OrgForm from "@/components/OrgForm";

interface EditProfilePageProps {
  params: Promise<{ OrgId: string }>;
}

export default function EditProfilePage({ params }: EditProfilePageProps) {
  const { OrgId: orgId } = use(params);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    organization,
    isLoading,
    isError,
    error,
    updateOrganizationAsync,
    updateError,
    uploadLogoAsync,
    isUploadingLogo,
  } = useOrganizatoinStore(orgId);

  // Update organization information
  const handleUpdate = async (formDataPayload: OrganizationRequest) => {
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await updateOrganizationAsync(formDataPayload);

      setSuccessMessage("Changes saved successfully!");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to update organization.",
      );
    }
  };

  // Update organization logo
  const handleLogoUpdate = async (file: File) => {
    try {
      const result = await uploadLogoAsync(file);

      setSuccessMessage("Logo uploaded successfully!");

      // Adapt the result to the response shape
      // expected by LogoUploader.
      return {
        success: true,
        data: result,
      };
    } catch (err) {
      return {
        success: false,
        message: err instanceof Error ? err.message : "Failed to upload logo.",
      };
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-600">
            Loading organization data...
          </span>
        </div>
      </div>
    );
  }

  // Error state
  if (isError || !organization) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error || "Organization not found."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4 flex justify-center items-center">
      <div className="w-full max-w-xl">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
          {/* Header */}
          <div
            className="h-28 w-full relative"
            style={{
              background:
                "linear-gradient(120deg, #1D4ED8 0%, #2563EB 55%, #38BDF8 100%)",
            }}
          >
            <div className="absolute inset-0 bg-black/5" />
          </div>

          {/* Logo */}
          <div className="flex justify-center -mt-12 mb-3">
            <div className="p-1 bg-white rounded-full shadow-md">
              <LogoUploader
                key={organization.logo_url}
                currentLogo={organization.logo_url}
                onUpload={handleLogoUpdate}
                showSkip={false}
                size={84}
              />
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-8 pb-8 pt-2">
            {successMessage && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl">
                {successMessage}
              </div>
            )}

            {(errorMessage || updateError) && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
                {errorMessage || updateError}
              </div>
            )}

            <OrgForm initialData={organization} />
          </div>
        </div>
      </div>
    </div>
  );
}
