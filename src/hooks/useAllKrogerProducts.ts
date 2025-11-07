import { useQueries } from "@tanstack/react-query";
import { getKrogerProducts, getKrogerToken } from "../endpoints/kroger";
import { KROGER_SEARCH_TERMS } from "../constants";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

export const useAllKrogerProducts = () => {
  return useQueries({
    queries: KROGER_SEARCH_TERMS.map((term) => ({
      queryKey: ["krogerProducts", term],
      queryFn: async () => {
        const token = await getKrogerToken();
        if (!token) {
          throw new Error("No se pudo obtener el token de Kroger");
        }
        return getKrogerProducts(term, token);
      },
      enabled: false, // No ejecutar automáticamente, solo manualmente con refetch
      staleTime: 1000 * 60 * 10, // 10 minutos
      gcTime: 1000 * 60 * 60 * 24, // 24 horas
    })),
  });
};

// Helper para obtener todos los productos combinados
export const useAllKrogerProductsFlat = () => {
  const queries = useAllKrogerProducts();

  const allProducts: SimplifiedProduct[] = [];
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
