import { MercadonaCategoryProduct } from "../types/mercadona/category";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";

/**
 * Transforma un producto de Mercadona a un formato simplificado
 * @param product - Producto completo de Mercadona
 * @param categoryId - ID de la categoría por la cual se buscó el producto
 * @returns Producto simplificado con solo los campos especificados
 */
export const simplifyProduct = (
  product: MercadonaCategoryProduct,
  categoryId: string
): SimplifiedProduct => {
  return {
    id: product.id,
    display_name: product.display_name,
    category: categoryId, // ID de la categoría por la cual se buscó
    unit_size: product.price_instructions.unit_size,
    unit_price: product.price_instructions.unit_price,
    reference_format: product.price_instructions.reference_format,
    size_format: product.price_instructions.size_format,
    share_url: product.share_url,
  };
};

/**
 * Transforma un array de productos a formato simplificado
 * @param products - Array de productos completos
 * @param categoryId - ID de la categoría por la cual se buscaron los productos
 * @returns Array de productos simplificados
 */
export const simplifyProducts = (
  products: MercadonaCategoryProduct[],
  categoryId: string
): SimplifiedProduct[] => {
  return products.map((product) => simplifyProduct(product, categoryId));
};
