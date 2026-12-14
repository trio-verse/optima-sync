"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Unlock, Loader2, Trash2, Pencil, X } from "lucide-react";
import {
  useProjectVersions,
  useProjectVersion,
  useUpdateProjectVersion,
  useFreezeProjectVersion,
  useDeleteProjectVersion,
} from "@/hooks/ProjectState/useProjectVersionState";
import type { ProjectVersion } from "@/types/project";

export default function VersionsTab({
  projectId,
  orgId,
  versionsData: initialVersionsData = [],
  selectedVersionId,
  setSelectedVersionId,
  handleAcknowledgeFork,
  forkAcknowledged,
}: {
  projectId: number | string;
  orgId: string;
  versionsData?: ProjectVersion[];
  selectedVersionId?: number | string;
  setSelectedVersionId: (id: any) => void;
  handleAcknowledgeFork?: () => void;
  forkAcknowledged?: boolean;
}) {
  const router = useRouter();
  const numberProjectId = Number(projectId);
  const numberSelectedId = Number(selectedVersionId);

  const [editingVersion, setEditingVersion] = useState<ProjectVersion | null>(
    null,
  );
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    changeDescription: "",
  });
  const [editError, setEditError] = useState("");

  const {
    data: fetchedVersions,
    isFetching: isRefreshing,
    refetch: refetchVersions,
  } = useProjectVersions(orgId, numberProjectId);

  const { isFetching: isFetchingDetail } = useProjectVersion(
    orgId,
    numberProjectId,
    numberSelectedId,
  );

  const updateVersionMutation = useUpdateProjectVersion(orgId, numberProjectId);
  const freezeVersionMutation = useFreezeProjectVersion(orgId, numberProjectId);
  const deleteVersionMutation = useDeleteProjectVersion(orgId, numberProjectId);

  // ضمان أن versionsData مصفوفة دائماً لتجنب أخطاء .map أو .find
  const rawVersions: unknown = fetchedVersions ?? initialVersionsData ?? [];
  const versionsData: ProjectVersion[] = Array.isArray(rawVersions)
    ? rawVersions
    : Array.isArray((rawVersions as any)?.data)
      ? (rawVersions as any).data
      : [];

  const selectedVersion =
    versionsData.find((v) => Number(v.id) === numberSelectedId) ||
    versionsData[0];
  const isFrozen = selectedVersion?.freeze;

  const isMutatingId =
    (freezeVersionMutation.isPending && freezeVersionMutation.variables) ||
    (deleteVersionMutation.isPending && deleteVersionMutation.variables) ||
    null;

  const handleSelectVersion = (vId: number | string) => {
    setSelectedVersionId(vId);
  };

  const handleFreeze = (versionId: number) => {
    freezeVersionMutation.mutate(versionId, {
      onSuccess: () => {
        router.refresh();
      },
      onError: (err: any) => {
        alert(err?.message || "Failed to freeze version");
      },
    });
  };

  const handleDelete = (versionId: number) => {
    if (!window.confirm("Are you sure you want to delete this version?"))
      return;

    deleteVersionMutation.mutate(versionId, {
      onSuccess: () => {
        router.refresh();
      },
      onError: (err: any) => {
        alert(err?.message || "Failed to delete version");
      },
    });
  };

  const handleOpenEdit = (v: ProjectVersion, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingVersion(v);
    setEditForm({
      title: v.title || "",
      description: v.description || "",
      changeDescription: v.change_description || "",
    });
    setEditError("");
  };

  const handleSaveEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingVersion) return;

    setEditError("");
    updateVersionMutation.mutate(
      {
        versionId: Number(editingVersion.id),
        input: {
          title: editForm.title,
          description: editForm.description,
          change_description: editForm.changeDescription,
        },
      },
      {
        onSuccess: () => {
          setEditingVersion(null);
          router.refresh();
        },
        onError: (err: any) => {
          setEditError(err?.message || "Failed to update version");
        },
      },
    );
  };

  return (
    <div className="space-y-4 w-full">
      {isFrozen && !forkAcknowledged && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3.5 sm:p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-start sm:items-center gap-2.5">
            <Lock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed">
              You are viewing a frozen version{" "}
              <strong>(v{selectedVersion?.version_number})</strong>. Making any
              changes will automatically fork and create a new active version
              branch.
            </span>
          </div>
          {handleAcknowledgeFork && (
            <button
              onClick={handleAcknowledgeFork}
              className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 active:scale-95 text-white px-3.5 py-1.5 rounded-xl font-bold transition shrink-0 text-center cursor-pointer"
            >
              confirm
            </button>
          )}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Project Versions Timeline
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Manage and track project versions and snapshots.
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => refetchVersions()}
              disabled={isRefreshing}
              className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 transition shrink-0 cursor-pointer"
              title="Refresh versions"
            >
              <Loader2
                className={`w-4 h-4 ${isRefreshing ? "animate-spin text-blue-600" : "hidden"}`}
              />
              {!isRefreshing && (
                <span className="text-xs font-semibold px-1">Refresh</span>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {versionsData.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No versions available.
            </div>
          ) : (
            versionsData.map((v) => {
              const isSelected = Number(v.id) === numberSelectedId;
              const isRowLoading = Number(isMutatingId) === Number(v.id);

              return (
                <div
                  key={v.id}
                  onClick={() => handleSelectVersion(v.id)}
                  className={`p-3.5 sm:p-4 rounded-xl border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/20"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span className="px-2.5 py-1 bg-blue-600 text-white font-bold text-xs rounded-lg shrink-0 mt-0.5 sm:mt-0">
                      v{v.version_number}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-slate-800 break-words flex items-center gap-2">
                        {v.title || "Untitled Version"}
                        {isSelected && isFetchingDetail && (
                          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
                        )}
                      </p>
                      {v.change_description && (
                        <p className="text-[10px] sm:text-xs text-blue-500 italic">
                          {v.change_description}
                        </p>
                      )}
                      <p className="text-[10px] sm:text-xs text-slate-400">
                        Created:{" "}
                        {v.created_at
                          ? new Date(v.created_at).toLocaleDateString()
                          : "N/A"}{" "}
                        by {v.created_by_user?.name || "Admin"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 shrink-0 self-end sm:self-center">
                    {v.freeze ? (
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-600 text-[10px] sm:text-xs font-bold rounded-full flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Frozen
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[10px] sm:text-xs font-bold rounded-full flex items-center gap-1">
                        <Unlock className="w-3 h-3" /> Active
                      </span>
                    )}

                    {!v.freeze && (
                      <button
                        onClick={(e) => handleOpenEdit(v, e)}
                        disabled={isRowLoading}
                        className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition cursor-pointer"
                        title="Edit version"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}

                    {!v.freeze && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFreeze(Number(v.id));
                        }}
                        disabled={isRowLoading}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold rounded-lg transition cursor-pointer flex items-center gap-1"
                      >
                        {freezeVersionMutation.isPending &&
                          Number(freezeVersionMutation.variables) ===
                            Number(v.id) && (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          )}
                        Freeze
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(Number(v.id));
                      }}
                      disabled={isRowLoading}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition cursor-pointer"
                      title="Delete version"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Modal: Edit Version (Update Version) */}
      {editingVersion && (
        <div
          onClick={() =>
            !updateVersionMutation.isPending && setEditingVersion(null)
          }
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-5 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 text-sm">
                Edit Version v{editingVersion.version_number}
              </h3>
              <button
                onClick={() => setEditingVersion(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {editError && (
              <div className="p-2.5 bg-red-50 text-red-600 rounded-xl text-center font-medium">
                {editError}
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">
                  Change Description
                </label>
                <textarea
                  rows={2}
                  value={editForm.changeDescription}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      changeDescription: e.target.value,
                    })
                  }
                  placeholder="e.g. Scope changed after client review"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  disabled={updateVersionMutation.isPending}
                  onClick={() => setEditingVersion(null)}
                  className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateVersionMutation.isPending}
                  className="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {updateVersionMutation.isPending && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  )}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
