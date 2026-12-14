"use client";

import { useState } from "react";
import {
  Info,
  GitBranch,
  Layers,
  DollarSign,
  Users,
  Video,
  Lock,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import type { Project } from "@/types/project";
import { useProject } from "@/hooks/ProjectState/useProjectDeatailsState";

import ProjectHeader from "./ProjectHeader";
import OverviewTab from "./OverviewTab";
import VersionsTab from "./VersionsTab";
import FeaturesTab from "./FeaturesTab";
import ExpensesTab from "./ExpensesTab";
import TeamTab from "./TeamTab";
import MeetingsTab from "./MeetingsTab";
import { ProjectVersion } from "../../types/project";

type ProjectDetails = Project & Record<string, any>;

interface ProjectDetailsViewProps {
  orgId: string;
  projectId: string | number;
}

export default function ProjectDetailsView({
  orgId,
  projectId,
}: ProjectDetailsViewProps) {
  const numberProjectId = Number(projectId);
  const [activeTab, setActiveTab] = useState("info");

  const { data, isPending, isError, error } = useProject(
    orgId,
    numberProjectId,
  );

  const project = data as ProjectDetails | undefined;
  console.log(project, "hhhhh");
  if (isPending) {
    return (
      <div className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto" dir="ltr">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-slate-500 text-sm font-semibold">
            Loading project...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto" dir="ltr">
        <div className="bg-white rounded-2xl border border-red-200 p-12 flex flex-col items-center justify-center gap-3 text-center">
          <AlertTriangle className="w-8 h-8 text-red-500" />
          <p className="text-slate-700 text-sm font-bold">
            Failed to load project
          </p>
          <p className="text-slate-400 text-xs">
            {(error as Error | null)?.message || "Project not found."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <ProjectDetailsContent
      key={project.current_version?.id}
      project={project}
      orgId={orgId}
      projectId={numberProjectId}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
}

interface ProjectDetailsContentProps {
  project: ProjectDetails;
  orgId: string;
  projectId: number;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

function ProjectDetailsContent({
  project,
  orgId,
  projectId,
  activeTab,
  onTabChange,
}: ProjectDetailsContentProps) {
  const current_version = (project.current_version ?? {}) as ProjectVersion;

  const {
    freeze_versions_data: versions_data = [],
    features = [],
    costs = [],
    employees = [],
  } = project;

  const [selectedVersionId, setSelectedVersionId] = useState(
    current_version?.id || versions_data[0]?.id,
  );
  const [forkAcknowledged, setForkAcknowledged] = useState(false);

  const activeVersionObj: ProjectVersion =
    versions_data.find((v) => Number(v.id) === Number(selectedVersionId)) ||
    current_version;

  const isFrozen = Boolean(activeVersionObj?.freeze);
  const isEditingAllowed =
    Boolean(activeVersionObj?.is_editable) || forkAcknowledged;

  const handleAcknowledgeFork = () => setForkAcknowledged(true);

  const tabs = [
    { id: "info", label: "Overview", icon: Info },
    {
      id: "versions",
      label: `Versions (${versions_data?.length || 0})`,
      icon: GitBranch,
    },
    {
      id: "features",
      label: `Features (${features?.length || 0})`,
      icon: Layers,
    },
    {
      id: "expenses",
      label: `Costs (${costs?.length || 0})`,
      icon: DollarSign,
    },
    { id: "team", label: `Team (${employees?.length || 0})`, icon: Users },
    { id: "meetings", label: "Meetings", icon: Video },
  ];

  return (
    <div
      className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6 bg-slate-50/50 min-h-screen text-slate-800"
      dir="ltr"
    >
      {isFrozen && !forkAcknowledged && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3.5 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-start sm:items-center gap-2.5">
            <Lock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed">
              أنت تعرض إصداراً مجمّداً{" "}
              <strong>(v{activeVersionObj?.version_number})</strong>. أي تعديل
              (على الميزات، التكاليف، الفريق، أو الاجتماعات) سيُنشئ نسخة جديدة
              نشطة تلقائياً.
            </span>
          </div>
          <button
            onClick={handleAcknowledgeFork}
            className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 active:scale-95 text-white px-4 py-1.5 rounded-xl font-bold transition shrink-0 text-center cursor-pointer"
          >
            موافق
          </button>
        </div>
      )}

      <ProjectHeader
        project={project}
        currentVersion={current_version}
        versionsData={versions_data}
        orgId={orgId}
        selectedVersionId={selectedVersionId}
        setSelectedVersionId={setSelectedVersionId}
      />

      <div className="flex items-center gap-1 border-b border-slate-200 bg-white px-2 sm:px-4 rounded-xl shadow-sm overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-3 sm:px-4 py-3 sm:py-3.5 text-xs font-semibold border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "info" && (
        <OverviewTab project={project} activeVersionObj={activeVersionObj} />
      )}

      {/* TAB 2: VERSIONS HISTORY */}
      {activeTab === "versions" && (
        <VersionsTab
          projectId={projectId}
          orgId={orgId}
          versionsData={versions_data}
          selectedVersionId={selectedVersionId}
          setSelectedVersionId={setSelectedVersionId}
          handleAcknowledgeFork={handleAcknowledgeFork}
          forkAcknowledged={forkAcknowledged}
        />
      )}

      {/* TAB 3: FEATURES */}
      {activeTab === "features" && (
        <FeaturesTab
          projectId={projectId}
          orgId={orgId}
          features={features}
          activeVersionObj={activeVersionObj}
          isEditingAllowed={isEditingAllowed}
        />
      )}

      {/* TAB 4: COSTS */}
      {activeTab === "expenses" && (
        <ExpensesTab
          projectId={projectId}
          orgId={orgId}
          costs={costs}
          activeVersionObj={activeVersionObj}
          isEditingAllowed={isEditingAllowed}
        />
      )}

      {/* TAB 5: TEAM */}
      {activeTab === "team" && (
        <TeamTab
          projectId={projectId}
          orgId={orgId}
          activeVersionObj={activeVersionObj}
          isEditingAllowed={isEditingAllowed}
        />
      )}

      {/* TAB 6: MEETINGS */}
      {activeTab === "meetings" && (
        <MeetingsTab
          projectId={projectId}
          orgId={orgId}
          meetings={project?.meetings || []}
          activeVersionObj={activeVersionObj}
          isEditingAllowed={isEditingAllowed}
        />
      )}
    </div>
  );
}
