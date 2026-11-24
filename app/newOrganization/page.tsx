"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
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

  return (
    <div>
      <Model
        isbackDropClose={false}
        title="Add New Organisation"
        buttonText="Add New Organisation"
      >
        {(closeModal) => <OrgForm onSuccessClose={closeModal} />}
      </Model>
    </div>
  );
}
