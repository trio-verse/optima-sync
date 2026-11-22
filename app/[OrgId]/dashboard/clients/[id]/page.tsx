"use client";
import { use } from "react";
import ClientProfile from "@/components/ClientComponent/ClientProfile";
interface ClientProfilePageProps {
  params: Promise<{ OrgId: string; id: number }>;
}
export default function ClientProfilePage({ params }: ClientProfilePageProps) {
  const resolvedParams = params ? use(params) : null;
  const orgId = resolvedParams?.OrgId;
  const id = resolvedParams?.id;
  return <ClientProfile orgId={orgId} clientId={id} />;
}
