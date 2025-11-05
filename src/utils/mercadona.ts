import { getMercadonaCategory } from "../endpoints/mercadona";
import { MercadonaCategoryProduct } from "../types/mercadona/category";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { simplifyProducts } from "./productTransform";

/**
 * Obtiene los primeros 10 productos de una categoría de Mercadona en formato simplificado
 * @param categoryId - ID de la categoría
 * @returns Array con los primeros 10 productos simplificados de la categoría, o null si hay error
 */
export const getFirst10ProductsFromCategory = async (
  categoryId: string
): Promise<SimplifiedProduct[] | null> => {
  try {
    // Obtener la categoría
    const category = await getMercadonaCategory(categoryId);

    if (!category) {
      return null;
    }

    // Buscar la primera subcategoría que tenga productos
    if (category.categories) {
      for (const subcategory of category.categories) {
        if (subcategory.products && subcategory.products.length > 0) {
          // Obtener los primeros 10 productos y simplificarlos
          const products = subcategory.products.slice(0, 10);
          return simplifyProducts(products, categoryId);
        }
      }
    }

    // Si no se encontraron productos, devolver array vacío
    return [];
  } catch (error) {
    console.error("Error al obtener productos de la categoría:", error);
    return null;
  }
};
