"use client";
import CreateClient from "@/components/ClientComponent/CreateClient";
import { use } from "react";
interface CreateClientPageProps {
  params: Promise<{ OrgId: string }>;
}
export default function CreateClientPage({ params }: CreateClientPageProps) {
  const resolvedParams = params ? use(params) : null;
  const orgId = resolvedParams?.OrgId;

  return <CreateClient orgId={orgId} />;
}
