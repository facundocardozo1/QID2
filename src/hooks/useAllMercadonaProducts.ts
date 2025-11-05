import { useQueries } from "@tanstack/react-query";
import { getFirst10ProductsFromCategory } from "../utils/mercadona";
import { MERCADONA_CATEGORY_IDS } from "../constants";
import { MercadonaCategoryProduct } from "../types/mercadona/category";

export const useAllMercadonaProducts = () => {
  return useQueries({
    queries: MERCADONA_CATEGORY_IDS.map((categoryId) => ({
      queryKey: ["mercadonaProducts", categoryId],
      queryFn: () => getFirst10ProductsFromCategory(categoryId),
      enabled: false, // No ejecutar automáticamente, solo manualmente con refetch
      staleTime: 1000 * 60 * 10, // 10 minutos
      gcTime: 1000 * 60 * 60 * 24, // 24 horas
    })),
  });
};

// Helper para obtener todos los productos combinados
export const useAllMercadonaProductsFlat = () => {
  const queries = useAllMercadonaProducts();

  const allProducts: MercadonaCategoryProduct[] = [];
  const isLoading = queries.some((query) => query.isLoading);
  const isFetching = queries.some((query) => query.isFetching);
  const hasError = queries.some((query) => query.error);
  const errors = queries
    .map((query) => query.error)
    .filter((error) => error !== null);

  queries.forEach((query) => {
    if (query.data && Array.isArray(query.data)) {
      allProducts.push(...query.data);
    }
  });

  return {
    products: allProducts,
    isLoading,
    isFetching,
    hasError,
    errors,
    queries, // Para acceso individual si se necesita
    refetch: () => {
      queries.forEach((query) => query.refetch());
    },
  };
};
