import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createOrganization,
  getOrganizationById,
  updateOrganization,
  uploadInitialLogo,
} from "@/actions/OrganizationActions/organizationActions";
import {
  Organization,
  OrganizationRequest,
  UploadOrganizationLogo,
} from "@/types";

export default function useOrganizatoinStore(orgId: string) {
  const queryClient = useQueryClient();

  const queryKey = ["organization", orgId];

  const organizationQuery = useQuery({
    queryKey,
    queryFn: async () => {
      const response = await getOrganizationById(orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch organization");
      }
      return response.data;
    },
    enabled: Boolean(orgId),
  });
  const createOrganizationMutation = useMutation({
    mutationFn: async (organization: OrganizationRequest) => {
      const response = await createOrganization(organization);
      if (!response.success) {
        throw new Error(response.message || "Failed to create organization");
      }
      return response.data;
    },
    onSuccess: (createdOrganization: Organization) => {
      queryClient.setQueryData<Organization>(
        queryKey,
        createdOrganization,
      );
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const updateOrganizationMutation = useMutation({
    mutationFn: async (organization: OrganizationRequest) => {
      const response = await updateOrganization(orgId, organization);
      if (!response.success) {
        throw new Error(response.message || "Failed to update organization");
      }
      return response.data;
    },
    onSuccess: (updatedOrganization: Organization) => {
      queryClient.setQueryData<Organization>(
        queryKey,
        updatedOrganization,
      );
    },

    onError: (error) => {
      console.log(error);
    },
  });
  const uploadLogoMutation = useMutation({
    mutationFn: async (imageFile: File) => {
      const response = await uploadInitialLogo(imageFile, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to upload logo");
      }
      return response.data;
    },
    onSuccess: (logoUploaded: UploadOrganizationLogo) => {
      queryClient.setQueryData<Organization>(queryKey, (oldOrganization) => {
        if (!oldOrganization) return oldOrganization;

        return {
          ...oldOrganization,
          logo_url: logoUploaded.logo_url,
        };
      });
    },
    onError: (error) => {
      console.log(error);
    },
  });

  return {
    organization: organizationQuery.data,
    isLoading: organizationQuery.isLoading,
    isError: organizationQuery.isError,
    error: organizationQuery.error?.message,
  createOrganizationAsync: createOrganizationMutation.mutateAsync,
    isAdding: createOrganizationMutation.isPending,
    submitted: createOrganizationMutation.isSuccess,
    updateOrganization: updateOrganizationMutation.mutate,
    isUpdate: updateOrganizationMutation.isPending,
    updateError: updateOrganizationMutation.error?.message,
    uploadLogo: uploadLogoMutation.mutate,
    updateOrganizationAsync: updateOrganizationMutation.mutateAsync,
uploadLogoAsync: uploadLogoMutation.mutateAsync,
    isUploadingLogo: uploadLogoMutation.isPending,
    uploadLogoError: uploadLogoMutation.error?.message,
  };
}
