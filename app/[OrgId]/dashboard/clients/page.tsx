import ClientsList from "@/components/ClientComponent/ClientList";
import React, { use } from "react";

const ClientPage = ({ params }: { params: Promise<{ OrgId: string }> }) => {
  const resolvedParams = params ? use(params) : null;
  const orgId = resolvedParams?.OrgId;
  return <ClientsList orgId={orgId} />;
};
export default ClientPage;
