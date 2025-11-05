import { getMercadonaCategory } from "../endpoints/mercadona";
import { MercadonaCategoryProduct } from "../types/mercadona/category";

/**
 * Obtiene los primeros 10 productos de una categoría de Mercadona
 * @param categoryId - ID de la categoría
 * @returns Array con los primeros 10 productos de la categoría, o null si hay error
 */
export const getFirst10ProductsFromCategory = async (
  categoryId: string
): Promise<MercadonaCategoryProduct[] | null> => {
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
          // Devolver los primeros 10 productos de la primera subcategoría encontrada
          return subcategory.products.slice(0, 10);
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
