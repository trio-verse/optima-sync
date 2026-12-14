"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { Printer, Loader2 } from "lucide-react";
import QuotationHeader from "./qotation/QuotationHeader";
import ContractDetails from "./qotation/ContractDetails";
import FeatureList from "./qotation/FeatureList";
import PricingSummary from "./qotation/pricingSummary";
import PricingTotalsAndTerms from "./qotation/FinancialSummary";
import Signatures from "./qotation/Signatures";
import QuotationFooter from "./qotation/QuotationFooter";
import { useProject } from "@/hooks/ProjectState/useProjectDeatailsState";
import { useGenerateQuotationPdf } from "@/hooks/ProjectState/useProjectQuotationState";

export default function PdfPage({
  orgId = "",
  projectId = 0,
}: {
  orgId?: string;
  projectId?: string | number;
}) {
  const searchParams = useSearchParams();
  const vId = Number(searchParams.get("versionId") || 0);
  const numProjectId = Number(projectId);

  // جلب بيانات المشروع الحقيقية (105 / 81)
  const { data: rawProject, isPending } = useProject(orgId, numProjectId);
  const project: any = (rawProject as any)?.data ?? rawProject;

  // هوك توليد PDF / تجميد الإصدار
  const generatePdfMutation = useGenerateQuotationPdf(orgId, numProjectId);

  const handlePrint = () => {
    if (!orgId || !numProjectId || !vId) {
      window.print();
      return;
    }

    generatePdfMutation.mutate(vId, {
      onSuccess: () => window.print(),
      onError: () => window.print(),
    });
  };

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[300px] gap-2 text-slate-500 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
        <span>Loading quotation...</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-6 text-center text-sm text-red-500">
        Project not found.
      </div>
    );
  }

  // استخراج الإصدار المطلوب (من النسخ المحفوظة أو الإصدار الحالي)
  const versions = Array.isArray(project.freeze_versions_data)
    ? project.freeze_versions_data
    : [];
  const targetVersion =
    versions.find((v: any) => Number(v.id) === vId) ||
    project.current_version ||
    {};

  // استخراج الميزات والتكاليف الفعلية
  const features = targetVersion.features_snapshot ?? project.features ?? [];
  const rawCosts = targetVersion.costs_snapshot ?? project.costs ?? [];

  const formattedCosts = rawCosts.map((c: any) => ({
    title: c.name || c.title,
    description: c.description || "",
    amount: Number(c.line_total ?? c.amount ?? 0),
  }));

  const clientName =
    project.client_details?.name ||
    project.client?.name ||
    project.clientName ||
    "N/A";

  return (
    <div>
      <div className="flex justify-end print:hidden mb-4">
        <button
          onClick={handlePrint}
          disabled={generatePdfMutation.isPending}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-sm cursor-pointer disabled:opacity-50"
        >
          {generatePdfMutation.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Printer className="w-4 h-4" />
          )}
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <QuotationHeader
        organization_name={project.organization?.name || "Optima Sync"}
        org_location={project.organization?.location || ""}
        quo_number={project.project_refrence_number || `PRJ-${project.id}`}
      />
      <ContractDetails
        issue_date={
          project.issue_date || project.created_at?.split("T")[0] || "N/A"
        }
        client_name={clientName}
        quotation_based_version_id={targetVersion.version_number || 1}
        valid_until={project.valid_until || "N/A"}
        project_title={targetVersion.title || project.title}
        project_description={
          targetVersion.description || project.description || ""
        }
      />
      <FeatureList
        features={features.map((f: any) => ({
          name: f.name,
          description: f.description || "",
        }))}
      />
      <PricingSummary
        development_fee={Number(
          project.development_fee ?? project.development_fees ?? 0,
        )}
        costs={formattedCosts}
      />
      <PricingTotalsAndTerms
        subtotal={Number(project.sub_total ?? 0)}
        tax={Number(project.tax ?? 0)}
        discount={Number(project.discount ?? 0)}
        total={Number(project.total_amount ?? 0)}
        currency={project.currency || "USD"}
        payment_terms={project.payment_terms || "N/A"}
        valid_until={project.valid_until || "N/A"}
      />
      <Signatures
        organization_name={project.organization?.name || "Optima Sync"}
        client_name={clientName}
      />
      <QuotationFooter
        organization_name={project.organization?.name || "Optima Sync"}
        quo_number={project.project_refrence_number || `PRJ-${project.id}`}
      />
    </div>
  );
}