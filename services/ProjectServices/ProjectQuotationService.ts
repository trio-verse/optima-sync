import {
  generateQuotationPdf,
  previewQuotation,
} from "@/actions/ProjectAction/quotationActions";
import { unwrap } from "@/lib/api/api-response";

export const ProjectQuotationService = {
  preview: (orgId: string, projectId: number, versionId: number) =>
    unwrap(previewQuotation(orgId, projectId, versionId)),
  generatePdf: (orgId: string, projectId: number, versionId: number) =>
    unwrap(generateQuotationPdf(orgId, projectId, versionId)),
};