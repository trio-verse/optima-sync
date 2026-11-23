"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import OrganisationForm from "@/components/OrganisationForm";

import useOrganizatoinStore from "@/hooks/OrganizationState/useOrganization";
import OrgForm from "@/components/OrgForm";
import { Model } from "@/components/ui/Model";

interface CreateOrganisationPageProps {
  params: Promise<{ OrgId: string }>;
}
export default function CreateOrganisationPage({
  params,
}: CreateOrganisationPageProps) {
  const router = useRouter();
  const {} = useOrganizatoinStore;
  const resolvedParams = params ? use(params) : null;
  const orgId = resolvedParams?.OrgId;
  const { createOrganization } = useOrganizatoinStore(orgId);
  const handleCreateOrganisation = (data) => {
    createOrganization(data);
  };

  return (
    <div>
      <Model
        isbackDropClose={false}
        title="Add New Workspace"
        buttonText="Add New Workspace"
      >
        {(closeModal) => <OrgForm onSuccessClose={closeModal} />}
      </Model>
    </div>
  );
}
