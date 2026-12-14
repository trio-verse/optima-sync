import EmployeeTab from "@/components/HrComponent/EmployeeTab";

interface EmployeesPageProps {
  params: Promise<{ OrgId: string }>;
}

export default async function EmployeesPage({ params }: EmployeesPageProps) {
  const { OrgId } = await params;
  console.log(OrgId, "employee");
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <EmployeeTab orgId={OrgId} />
    </div>
  );
}
