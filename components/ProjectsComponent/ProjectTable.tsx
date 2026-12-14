"use client";
import ProjectListHeader from "@/components/ProjectsComponent/ProjectItemsComponent/ProjectListHeader";
import { useState, useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, FileText } from "lucide-react";
import { createClient } from "@/actions/ClientActions/clientActions";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";
import ProjectFormModal from "./ProjectModal";
import FilteredProjects from "./ProjectItemsComponent/filteredProjects";
import DeleteProjectModal from "./ProjectItemsComponent/DeleteProjectModal";
import ProjectTableRow from "./ProjectItemsComponent/ProjectTableRow";
import {
  useProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from "@/hooks/ProjectState/useProjectStore";
import { useClients } from "@/hooks/ClientsState/useClients";
import { useCities } from "@/hooks/CitiesState/useCities";
import { useIndustries } from "@/hooks/IndustriesState/useIndustries";
interface ProjectsTableProps {
  orgId: string;
}
export default function ProjectsTable({ orgId }: ProjectsTableProps) {
  const {
    data: rawProjects,
    isPending: loading,
    isFetching,
    refetch,
  } = useProjects(orgId);

  const projects: Project[] = Array.isArray(rawProjects)
    ? rawProjects
    : Array.isArray((rawProjects as any)?.data)
      ? (rawProjects as any).data
      : Array.isArray((rawProjects as any)?.data?.data)
        ? (rawProjects as any).data.data
        : [];
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toISOString().split("T")[0];
  };

  const { clients = [], loadingclients: loadingClients } = useClients(orgId);
  const { cities, loadingcities } = useCities(orgId);
  const { industries, loadingindustries } = useIndustries(orgId);
  const loadingLookups = loadingcities || loadingindustries;

  const createProjectMutation = useCreateProject(orgId);
  const updateProjectMutation = useUpdateProject(orgId);
  const deleteProjectMutation = useDeleteProject(orgId);

  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [clientAddError, setClientAddError] = useState("");
  const [newProjectForm, setNewProjectForm] = useState({
    title: "",
    description: "",
    subTotal: "",
    profitPercentage: "20",
    clientId: "",
    clientName: "",
    clientEmail: "",
    status: "pending",
    deadline: "2026-12-31",
    startDate: "",
    endDate: "",
    duration: "",
    discount: "0",
    validUntilDays: "30",
    paymentTerms: "",
    tax: 0,
    issue_date: "",
    valid_until: "",
  });

  // حالات مودال حذف المشروع
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingProject, setDeletingProject] = useState(null);
  const [deleteConfirmationName, setDeleteConfirmationName] = useState("");

  const [deleteError, setDeleteError] = useState("");
  const [editingProject, setEditingProject] = useState(null);
  const [isAddingNewClient, setIsAddingNewClient] = useState(false);
  const [newClientData, setNewClientData] = useState({
    name: "",
    type: "individual",
    city_id: "",
    industry_id: "",
    phone: "",
    email: "",
    whatsapp: "",
    facebook: "",
    instagram: "",
    website: "",
    address: "",
    notes: "",
  });
  const [createError, setCreateError] = useState("");

  // حساب السعر النهائي تلقائياً
  const subTotalNum = parseFloat(newProjectForm.subTotal) || 0;
  const profitNum = parseFloat(newProjectForm.profitPercentage) || 0;
  const calculatedTotal = (
    subTotalNum +
    (subTotalNum * profitNum) / 100
  ).toFixed(2);

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setIsAddingNewClient(false);
    setCreateError("");
    setNewClientData({
      name: "",
      type: "individual",
      city_id: "",
      industry_id: "",
      phone: "",
      email: "",
      whatsapp: "",
      facebook: "",
      instagram: "",
      website: "",
      address: "",
      notes: "",
    });
    setClientAddError("");
    setNewProjectForm({
      title: "",
      description: "",
      subTotal: "",
      profitPercentage: "20",
      clientId: "",
      clientName: "",
      clientEmail: "",
      status: "pending",
      deadline: "2026-12-31",
      startDate: "",
      endDate: "",
      duration: "",
      discount: "0",
      validUntilDays: "30",
      paymentTerms: "",
      tax: 0,
      issue_date: "",
      valid_until: "",
    });
    setIsCreateModalOpen(true);
  };

  // Mutation لإضافة عميل جديد بكافة الحقول
  const addClientMutation = useMutation<any, Error, any>({
    mutationFn: (clientPayload: any) => createClient(clientPayload, orgId),
    onSuccess: (result: any) => {
      if (result?.success) {
        const createdClient = result.data || {};

        queryClient.invalidateQueries({ queryKey: ["clients"] });

        setNewProjectForm((prev) => ({
          ...prev,
          clientId: String(createdClient.id || ""),
          clientName: createdClient.name || newClientData.name,
          clientEmail:
            createdClient.email ||
            createdClient.contact_info?.email ||
            newClientData.email,
        }));

        setIsAddingNewClient(false);
        setNewClientData({
          name: "",
          type: "individual",
          city_id: "",
          industry_id: "",
          phone: "",
          email: "",
          whatsapp: "",
          facebook: "",
          instagram: "",
          website: "",
          address: "",
          notes: "",
        });
        setClientAddError("");
      } else {
        setClientAddError(
          result?.message || "Could not save client. Please check all fields.",
        );
      }
    },
    onError: () => {
      setClientAddError("An error occurred while creating client.");
    },
  });

  const handleCreateInlineClient = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newClientData.name.trim()) {
      setClientAddError("Client name is required.");
      return;
    }
    addClientMutation.mutate(newClientData);
  };

  const handleOpenEditModal = (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProject(project);
    setIsAddingNewClient(false);

    const p = project as any;
    const cv = p.current_version || {};

    const subTotalVal =
      p.sub_total ??
      (p.budget ? String(p.budget).replace(/[^0-9.]/g, "") : "") ??
      "";
    const profitVal = p.profit_percentage ?? "20";

    setNewProjectForm({
      title: cv.title || p.title || "",
      description: cv.description || p.description || "",
      subTotal: String(subTotalVal),
      profitPercentage: String(profitVal).replace(/[^0-9.]/g, ""),
      clientId: String(p.client_id || p.client?.id || ""),
      clientName: p.client?.name || p.clientName || "",
      clientEmail: p.client?.email || p.clientEmail || "",
      status: p.status || "pending",
      deadline: formatDateForInput(p.deadline) || "2026-12-31",
      startDate: formatDateForInput(cv.start_date || p.start_date) || "",
      endDate: formatDateForInput(cv.end_date || p.end_date) || "",
      duration: cv.duration || p.duration || "",
      discount: String(p.discount ?? "0"),
      validUntilDays: String(p.valid_until_days ?? "30"),
      paymentTerms: p.payment_terms || "",
      tax: Number(p.tax ?? 0) || 0,
      issue_date: formatDateForInput(p.issue_date) || "",
      valid_until: formatDateForInput(p.valid_until) || "",
    });

    setIsCreateModalOpen(true);
  };

  const handleOpenDeleteModal = (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingProject(project);
    setDeleteConfirmationName("");
    setDeleteError("");
    setIsDeleteModalOpen(true);
  };

  const handleDeleteProject = (e: React.SyntheticEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!deletingProject) return;

    const targetName =
      deletingProject.current_version?.title || deletingProject.title || "";
    if (deleteConfirmationName !== targetName) return;

    setDeleteError("");

    deleteProjectMutation.mutate(String(deletingProject.id), {
      onSuccess: () => {
        setIsDeleteModalOpen(false);
        setDeletingProject(null);
        setDeleteConfirmationName("");
      },
      onError: (err: any) => {
        setDeleteError(
          err?.message || "An error occurred while deleting the project",
        );
      },
    });
  };

  const resetProjectForm = () => {
    setNewProjectForm({
      title: "",
      description: "",
      subTotal: "",
      profitPercentage: "20",
      clientId: "",
      clientName: "",
      clientEmail: "",
      status: "pending",
      deadline: "2026-12-31",
      startDate: "",
      endDate: "",
      duration: "",
      discount: "0",
      validUntilDays: "30",
      paymentTerms: "",
      tax: 0,
      issue_date: "",
      valid_until: "",
    });
  };

  const handleSaveNewProject = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCreateError("");

    const formData: any = {
      title: newProjectForm.title,
      description: newProjectForm.description,
      status: newProjectForm.status,
      startDate: newProjectForm.startDate,
      start_date: newProjectForm.startDate,
      endDate: newProjectForm.endDate,
      end_date: newProjectForm.endDate,
      duration: newProjectForm.duration,
      subTotal: newProjectForm.subTotal,
      sub_total: parseFloat(newProjectForm.subTotal) || 0,
      profitPercentage: newProjectForm.profitPercentage,
      profit_percentage: parseFloat(newProjectForm.profitPercentage) || 0,
      totalAmount: calculatedTotal,
      total_amount: parseFloat(calculatedTotal) || 0,
      clientId: newProjectForm.clientId,
      client_id: newProjectForm.clientId,
      clientName: newProjectForm.clientName,
      clientEmail: newProjectForm.clientEmail,
      discount: parseFloat(newProjectForm.discount) || 0,
      valid_until_days: parseInt(newProjectForm.validUntilDays) || 30,
      payment_terms: newProjectForm.paymentTerms,
      tax: newProjectForm.tax,

      issue_date: newProjectForm.issue_date || undefined,
      valid_until: newProjectForm.valid_until || undefined,
    };

    if (editingProject) {
      updateProjectMutation.mutate(
        {
          projectId: String(editingProject.id),
          input: formData as UpdateProjectInput,
        },
        {
          onSuccess: () => {
            setIsCreateModalOpen(false);
            setEditingProject(null);
            resetProjectForm();
          },
          onError: (err: any) => {
            setCreateError(err?.message || "Failed to update project");
            console.error("Mutation error:", err);
          },
        },
      );
    } else {
      createProjectMutation.mutate(formData as CreateProjectInput, {
        onSuccess: () => {
          setIsCreateModalOpen(false);
          resetProjectForm();
        },
        onError: (err: any) => {
          setCreateError(err?.message || "Failed to create project");
          console.error("Mutation error:", err);
        },
      });
    }
  };

  const isSavingProject =
    createProjectMutation.isPending || updateProjectMutation.isPending;

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const title = project.current_version?.title || project.title || "";
      const clientName = project.client?.name || project.clientName || "";

      const matchesSearch =
        title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        clientName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: projects.length,
      inProgress: projects.filter((p) => p.status === "in_progress").length,
      pending: projects.filter(
        (p) =>
          p.status === "pending" ||
          p.status === "under_review" ||
          p.status === "new",
      ).length,
      completed: projects.filter((p) => p.status === "completed").length,
    };
  }, [projects]);

  const currentProjectTitle = deletingProject
    ? deletingProject.current_version?.title || deletingProject.title || ""
    : "";

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6" dir="ltr">
      {/* Header */}
      <ProjectListHeader
        orgId={orgId}
        stats={stats}
        onOpenCreate={handleOpenCreateModal}
        onRefresh={() => refetch()}
        isRefreshing={isFetching}
      />

      {/* Filters and Search */}
      <FilteredProjects
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />
      {/* Projects View */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-12 text-center flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <span className="text-xs text-gray-400 font-medium">
            Fetching project data...
          </span>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-8 sm:p-12 text-center space-y-3">
          <FileText className="w-10 h-10 text-gray-300 mx-auto" />
          <p className="text-sm font-semibold text-gray-700">
            No projects found
          </p>
          <p className="text-xs text-gray-400">
            Try adjusting your search criteria or create a new project.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4">Client</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Budget</th>
                  <th className="py-3.5 px-4">Deadline</th>
                  <th className="py-3.5 px-4 text-center">Files</th>
                  <th className="py-3.5 px-4 text-right">Submitted</th>
                  <th className="py-3.5 px-4 text-center">Actions</th>
                  <th className="py-3.5 px-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {filteredProjects.map((project) => (
                  <ProjectTableRow
                    key={project.id}
                    project={project}
                    orgId={orgId}
                    onEdit={(e) => handleOpenEditModal(project, e)}
                    onDelete={(e) => handleOpenDeleteModal(project, e)}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
        </div>
      )}

      {/* 👇 استدعاء المكون الجديد هنا كبديل للمودال القديم */}
      {isCreateModalOpen && (
        <ProjectFormModal
          setIsCreateModalOpen={setIsCreateModalOpen}
          editingProject={editingProject}
          createError={createError}
          newProjectForm={newProjectForm}
          setNewProjectForm={setNewProjectForm}
          handleSaveNewProject={handleSaveNewProject}
          calculatedTotal={calculatedTotal}
          creating={isSavingProject}
          isAddingNewClient={isAddingNewClient}
          setIsAddingNewClient={setIsAddingNewClient}
          newClientData={newClientData}
          setNewClientData={setNewClientData}
          clients={clients}
          loadingClients={loadingClients}
          cities={cities}
          industries={industries}
          loadingLookups={loadingLookups}
          clientAddError={clientAddError}
          setClientAddError={setClientAddError}
          handleCreateInlineClient={handleCreateInlineClient}
          isClientPending={addClientMutation.isPending}
        />
      )}

      {/* Modal: Delete Project Confirmation */}
      <DeleteProjectModal
        isOpen={isDeleteModalOpen}
        projectTitle={currentProjectTitle}
        confirmationName={deleteConfirmationName}
        onConfirmationNameChange={setDeleteConfirmationName}
        error={deleteError}
        isDeleting={deleteProjectMutation.isPending}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteProject}
      />
    </div>
  );
}
