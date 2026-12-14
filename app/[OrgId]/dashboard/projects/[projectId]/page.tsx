import { getProjectById } from "@/actions/ProjectAction/projectDetailsAction"; // مسار ملف الأكشن الخاص بك
import ProjectDetailsView from "@/components/ProjectsComponent/ProjectDeatails"; // مكون الواجهة الرئيسي (Client Component)

export default async function ProjectDetailsPage({ params }) {
  const { OrgId: orgId, projectId } = await params;

  const response = await getProjectById(orgId, projectId);

  if (!response.success) {
    return (
      <div className="p-6 text-red-500">
        <p>حدث خطأ أثناء تحميل البيانات: {response.message}</p>
      </div>
    );
  }

  return (
    <ProjectDetailsView
      initialData={response.data}
      orgId={orgId}
      projectId={projectId}
    />
  );
}
