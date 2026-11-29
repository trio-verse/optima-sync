"use client";
import { Project } from "@/types/project";
import { ChevronRight, Paperclip, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProjectRowProps {
  project: Project;
  orgId: string;
  onEdit: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
}
export default function ProjectTableRow({
  project,
  orgId,
  onEdit,
  onDelete,
}: ProjectRowProps) {
  const router = useRouter();

  const statusBadges = {
    new: {
      label: "New",
      className: "bg-blue-50 text-blue-700 border-blue-200",
    },
    under_review: {
      label: "Under Review",
      className: "bg-purple-50 text-purple-700 border-purple-200",
    },
    in_progress: {
      label: "In Progress",
      className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    pending: {
      label: "Pending",
      className: "bg-purple-50 text-purple-700 border-purple-200",
    },
    completed: {
      label: "Completed",
      className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    cancelled: {
      label: "Cancelled",
      className: "bg-gray-50 text-gray-600 border-gray-200",
    },
  };

  const statusInfo = statusBadges[project.status] || statusBadges.new;

  const handleRowClick = () => {
    router.push(`/${orgId}/dashboard/projects/${project.id}`);
  };
  const getFormattedBudget = () => {
    const rawBudget =
      project.formatted_total_amount ||
      project.total_amount ||
      project.budget ||
      project.sub_total ||
      0;

    // إذا كانت القيمة كنص وتحتوي مسبقاً على $، نعرضها كما هي
    if (typeof rawBudget === "string" && rawBudget.includes("$"))
      return rawBudget;

    // استخراج الأرقام فقط وتنسيقها
    const numericValue =
      parseFloat(String(rawBudget).replace(/[^0-9.]/g, "")) || 0;
    return `$${numericValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  const displayBudget = getFormattedBudget();

  // 👇 2. تنسيق التاريخ ليظهر بشكل قصير وأنيق (YYYY-MM-DD)
  const rawDeadline =
    project.current_version?.end_date || project.end_date || project.deadline;
  const displayDeadline = rawDeadline ? String(rawDeadline).split("T")[0] : "-";

  // 👇 3. عدد الملفات
  const displayFilesCount =
    project.attachments_count ||
    project.attachmentsCount ||
    project.attachments?.length ||
    0;
  return (
    <tr
      onClick={handleRowClick}
      className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
    >
      <td className="py-4 px-4 max-w-xs">
        <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
          {project.current_version?.title || project.title}
        </p>
        <p className="text-[11px] text-gray-400 truncate mt-0.5">
          {project.reference_id || `#${project.id}`}
        </p>
      </td>

      <td className="py-4 px-4 whitespace-nowrap">
        <p className="font-semibold text-gray-700">
          {project.client?.name || project.clientName}
        </p>
        <p className="text-[11px] text-gray-400">
          {project.client?.email || project.clientEmail}
        </p>
      </td>

      <td className="py-4 px-4 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusInfo.className}`}
        >
          {statusInfo.label}
        </span>
      </td>

      <td className="py-4 px-4 font-bold text-gray-800 whitespace-nowrap">
        {displayBudget}
      </td>

      <td className="py-4 px-4 text-gray-500 whitespace-nowrap">
        {displayDeadline}
      </td>

      <td className="py-4 px-4 text-center whitespace-nowrap">
        <span className="inline-flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md text-[11px] font-medium">
          <Paperclip className="w-3 h-3 text-gray-400" />
          {displayFilesCount}
        </span>
      </td>

      <td className="py-4 px-4 text-right text-gray-400 whitespace-nowrap text-[11px]">
        {project.created_at
          ? new Date(project.created_at).toISOString().split("T")[0]
          : project.submittedAt}
      </td>

      <td
        className="py-4 px-4 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={onEdit}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
            title="Edit Project"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>

      <td className="py-4 px-4 text-right">
        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 transition-colors inline-block" />
      </td>
    </tr>
  );
}