import ProjectIntakeForm from "@/components/ProjectsComponent/ProjectIntakeForm";
export default async function RequestProjectPage({ params }) {
  const { reqId } = await params;
  return <ProjectIntakeForm token={reqId} />;
}
