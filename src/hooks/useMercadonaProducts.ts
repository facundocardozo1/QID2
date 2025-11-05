import { useQuery } from "@tanstack/react-query";
import { getFirst10ProductsFromCategory } from "../utils/mercadona";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

export const useMercadonaProducts = (categoryId: string) => {
  return useQuery({
    queryKey: ["mercadonaProducts", categoryId],
    queryFn: () => getFirst10ProductsFromCategory(categoryId),
    enabled: false, // Solo ejecutar si hay categoryId
  });
};
