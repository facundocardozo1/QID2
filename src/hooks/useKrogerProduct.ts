import { useQuery } from "@tanstack/react-query";
import { getFirst10ProductsFromCategory } from "../utils/mercadona";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { getKrogerProducts, getKrogerToken } from "../endpoints/kroger";

export const useKrogerProduct = (term: string) => {
  return useQuery({
    queryKey: ["krogerProducts", term],
    queryFn: async () => {
      const token = await getKrogerToken();
      if (!token) {
        throw new Error("No se pudo obtener el token de Kroger");
      }
      return getKrogerProducts(term, token);
    },
    enabled: false,
  });
};
