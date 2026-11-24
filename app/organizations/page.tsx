import { getMyOrganisations } from "@/actions/OrganizationActions/organizationActions";
import OrganisationsList from "@/components/OrgComponent/OrganisationsList";
import WelcomeNoOrg from "@/components/OrgComponent/WelcomeNoOrg";

export default async function OrganisationsPage() {
  const result = await getMyOrganisations();
  const organisations = result?.data || [];

  if (organisations.length === 0) {
    return <WelcomeNoOrg />;
  }

  return <OrganisationsList organisations={organisations} />;
}
