import { getProjects } from "@/actions/ProjectAction/projectAction";
import { generateProjectToken } from "@/actions/ProjectAction/publicProjectActions";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FolderKanban,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
} from "lucide-react";
import React, { useState } from "react";

export interface ProjectStats {
  total: number;
  inProgress: number;
  pending: number;
  completed: number;
}

export interface ProjectListHeaderProps {
  orgId: string;
  onOpenCreate: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  stats: ProjectStats;
}

export const ProjectListHeader = ({
orgId,
stats,
  onOpenCreate,
  onRefresh,
  isRefreshing = false,


}:ProjectListHeaderProps) => {
  const [generatingLink, setGeneratingLink] = useState(false);
  const [externalLink, setExternalLink] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(externalLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleGenerateLink = async () => {
    const t1 = Date.now();
    console.log("user start ", t1);
    setGeneratingLink(true);
    try {
      const result = await generateProjectToken(orgId, "");
      const t4 = Date.now();
      console.log("user end ", t4);

      if (result.success && result.data) {
        const baseUrl = window.location.origin;
        const fullUrl = `${baseUrl}/request-project/${result.data}`;
        setExternalLink(fullUrl);
      }
    } catch (error) {
      console.error("Error generating link:", error);
    } finally {
      setGeneratingLink(false);
    }
  };


  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FolderKanban className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 shrink-0" />
            <span>Project Management</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage and track incoming client project requests.
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full sm:w-auto">
          {/* حاوية الأزرار العلوية */}
          <div className="flex items-center gap-2.5 sm:gap-3 justify-end flex-wrap">
            <button
              onClick={handleGenerateLink}
              disabled={generatingLink}
              className="px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer disabled:opacity-50 border border-blue-200"
            >
              {generatingLink ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Link2 className="w-4 h-4" />
              )}
              <span>Generate Request Link</span>
            </button>

            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl transition border border-gray-200 shrink-0"
              title="Refresh projects"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin text-blue-600" : ""}`}
              />
            </button>

            <button
              type="button"
            onClick={onOpenCreate}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Create Project</span>
            </button>
          </div>

          {/* صندوق عرض الرابط المُولّد يظهر هنا بوضوح تام عند توليده */}
          {externalLink && (
            <div className="p-4 bg-gray-50 border border-blue-100 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 w-full">
              <div className="w-full flex-1">
                <span className="text-xs font-semibold text-gray-500 block mb-1">
                  Generated Client Request Link:
                </span>
                <input
                  type="text"
                  readOnly
                  value={externalLink}
                  className="w-full p-2 text-xs bg-white border border-gray-200 rounded-xl text-gray-800 select-all font-mono"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end shrink-0">
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? "Copied" : "Copy Link"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">Total Projects</p>
            <h4 className="text-xl font-bold text-gray-900 mt-0.5">
              {stats.total}
            </h4>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
            <FolderKanban className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">In Progress</p>
            <h4 className="text-xl font-bold text-amber-600 mt-0.5">
              {stats.inProgress}
            </h4>
          </div>
          <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">Pending Review</p>
            <h4 className="text-xl font-bold text-purple-600 mt-0.5">
              {stats.pending}
            </h4>
          </div>
          <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">Completed</p>
            <h4 className="text-xl font-bold text-emerald-600 mt-0.5">
              {stats.completed}
            </h4>
          </div>
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectListHeader;
