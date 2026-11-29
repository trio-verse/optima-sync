import { Loader2, Trash2, X } from "lucide-react";
import React from "react";

export interface DeleteProjectModalProps {
  isOpen: boolean;
  projectTitle: string;
  confirmationName: string;
  onConfirmationNameChange: (value: string) => void;
  error?: string;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: (e: React.SyntheticEvent | React.MouseEvent) => void;
}

const DeleteProjectModal = ({
  isOpen,
  projectTitle,
  confirmationName,
  onConfirmationNameChange,
  error = "",
  isDeleting = false,
  onClose,
  onConfirm,
}: DeleteProjectModalProps) => {
  if (!isOpen) return null;
  return (
    <div>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4 mx-2">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-red-600 flex items-center gap-2">
                <Trash2 className="w-5 h-5 shrink-0" />
                <span>Delete Project</span>
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs text-center font-medium">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <p className="text-xs text-gray-600">
                Are you sure you want to delete project{" "}
                <span className="font-bold text-gray-900">{projectTitle}</span>?
                This action cannot be undone.
              </p>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Type{" "}
                  <span className="font-mono text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                    {projectTitle}
                  </span>{" "}
                  to confirm:
                </label>
                <input
                  type="text"
                  value={confirmationName}
                  onChange={(e) => onConfirmationNameChange(e.target.value)}
                  placeholder="Enter project name..."
                  className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/25 focus:border-red-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={isDeleting || confirmationName !== projectTitle}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Project</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteProjectModal;
