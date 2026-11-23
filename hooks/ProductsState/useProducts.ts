import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProduct,
  getProducts,
  updateProduct,
} from "@/actions/ProductsActions/productsActions";
import { Product } from "@/types";

export function useProducts(orgId: string, enabled = true) {
  const queryClient = useQueryClient();
  const queryKey = ["products", orgId];
  const productsQuery = useQuery({
    queryKey,

    queryFn: async () => {
      const res = await getProducts(orgId);
      return res?.success ? res.data || [] : [];
    },
    enabled: enabled && !!orgId,
    staleTime: 5 * 60 * 1000,
  });

  const createMutation = useMutation({
    mutationFn: async (product: Product) => {
      const response = await createProduct(product, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to create product");
      }
      return response.data;
    },
    onSuccess: (createdProduct: Product) => {
      queryClient.setQueryData<Product[]>(queryKey, (oldProducts) => [
        createdProduct,
        ...(oldProducts || []),
      ]);
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (product: Product) => {
      const response = await updateProduct(product.id, product, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to update product");
      }
      return response.data;
    },
    onSuccess: (updatedProduct: Product) => {
      queryClient.setQueryData<Product[]>(queryKey, (oldProducts) => {
        if (!oldProducts) return oldProducts;

        return oldProducts.map((Product) =>
          Product.id === updatedProduct.id ? updatedProduct : Product,
        );
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });

  return {
    products: productsQuery.data || [],
    loadingProducts: productsQuery.isLoading,
    isError: productsQuery.isError,
    error: productsQuery.error?.message,
    addProduct: createMutation.mutate,
    isAdding: createMutation.isPending,
    submitted: createMutation.isSuccess,
    updateProduct: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    updateError: updateMutation.error?.message,
  };
}
