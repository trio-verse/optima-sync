import MarketingOverview from "@/components/MarketingComponent/MarketingOverview";

interface MarketingOverviewPageProps {
  params: Promise<{ OrgId: string }>;
}
export default async function MarketingOverviewPage({
  params,
}: MarketingOverviewPageProps) {
  const resolvedParams = await params;
  const orgId = resolvedParams?.OrgId;

  return <MarketingOverview orgId={orgId} />;
}
