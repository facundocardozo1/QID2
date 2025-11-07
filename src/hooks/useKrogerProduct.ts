import { useQuery } from "@tanstack/react-query";
import { getFirst10ProductsFromCategory } from "../utils/mercadona";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { getKrogerProducts } from "../endpoints/kroger";

export const useKrogerProduct = (term: string) => {
  return useQuery({
    queryKey: ["krogerProducts", term],
    queryFn: () => getKrogerProducts(term),
    enabled: false,
  });
};
