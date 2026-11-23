import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCity,
  getcities,
  updateCity,
} from "@/actions/CityActions/cityActions";
import { City } from "@/types";

export function useCities(orgId: string, enabled = true) {
  const queryClient = useQueryClient();

  const queryKey = ["cities", orgId];
  const citiesQuery = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await getcities(orgId);
      return res?.success ? res.data || [] : [];
    },
    enabled: enabled && !!orgId,
    staleTime: 5 * 60 * 1000,
  });

  const createMutation = useMutation({
    mutationFn: async (city: City) => {
      const response = await createCity(city, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to create city");
      }
      return response.data;
    },
    onSuccess: (createdCity: City) => {
      queryClient.setQueryData<City[]>(queryKey, (oldCitys) => [
        createdCity,
        ...(oldCitys || []),
      ]);
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (city: City) => {
      const response = await updateCity(city.id, city, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to update city");
      }
      return response.data;
    },
    onSuccess: (updatedCity: City) => {
      queryClient.setQueryData<City[]>(queryKey, (oldCitys) => {
        if (!oldCitys) return oldCitys;

        return oldCitys.map((City) =>
          City.id === updatedCity.id ? updatedCity : City,
        );
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });

  return {
    cities: citiesQuery.data || [],
    loadingcities: citiesQuery.isLoading,
    isError: citiesQuery.isError,
    error: citiesQuery.error?.message,
    addCity: createMutation.mutate,
    isAdding: createMutation.isPending,
    submitted: createMutation.isSuccess,
    updateCity: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    updateError: updateMutation.error?.message,
  };
}
