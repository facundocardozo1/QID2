import { MercadonaCategoryProduct } from "../types/mercadona/category";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { KrogerProduct } from "../types/kroger/product";
import {
  MERCADONA_CATEGORY_MAP,
  UNIT_TRANSFORMATION,
  PRICE_TRANSFORMATION,
} from "../constants";
import { unitToKg, unitToLiters } from "./unitConversions";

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
  const categoryNumber = parseInt(categoryId);
  const categoryString = MERCADONA_CATEGORY_MAP[categoryNumber];

  // Inicializar transforms y trust
  const transforms: SimplifiedProduct["transforms"] = [];
  let trust = 1;

  // Agregar transformación de precio para productos de Mercadona
  // (ya están en euros, pero agregamos la transformación con valor 1.15 para consistencia)
  transforms.push({
    transformId: PRICE_TRANSFORMATION.id,
    transformValue: PRICE_TRANSFORMATION.value,
  });

  // Multiplicar trust por cada valor de transformación en el arreglo
  trust = transforms.reduce(
    (acc, transform) => acc * transform.transformValue,
    trust
  );

  return {
    id: product.id,
    display_name: product.display_name,
    category: categoryString, // String mapeado de la categoría o ID si no existe en el mapa
    unit_size: product.price_instructions.unit_size,
    unit_price: product.price_instructions.unit_price,
    size_format: product.price_instructions.size_format,
    share_url: product.share_url,
    fetch_date: new Date().toISOString(), // Fecha actual en formato ISO
    source: `https://tienda.mercadona.es/api/categories/${categoryId}/`, // URL del endpoint
    trust,
    transforms,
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

/**
 * Extrae el número de un string de tamaño
 * Maneja casos como:
 * - "16 fl oz" -> 16
 * - "1 gal" -> 1
 * - "6 bottles / 33.8 fl oz" -> 33.8
 * - "4 cans / 12 fl oz" -> 12
 * - "4 ct / 7.5 fl oz" -> 7.5
 * @param size - String con tamaño y unidad
 * @returns Número extraído o 0 si no se encuentra
 */
const extractSizeNumber = (size: string): number => {
  if (!size) return 0;

  // Si hay un "/", buscar el número después del "/" (toma el tamaño total)
  if (size.includes("/")) {
    const parts = size.split("/");
    // Tomar la última parte después del "/" y limpiar espacios
    const afterSlash = parts[parts.length - 1].trim();
    // Buscar el primer número (puede ser decimal)
    const match = afterSlash.match(/^(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
  }

  // Caso normal: buscar el primer número al inicio
  const match = size.match(/^(\d+\.?\d*)/);
  return match ? parseFloat(match[1]) : 0;
};

/**
 * Extrae la unidad de un string de tamaño
 * Maneja casos como:
 * - "16 fl oz" -> "fl oz"
 * - "1 gal" -> "gal"
 * - "6 bottles / 33.8 fl oz" -> "fl oz"
 * - "4 cans / 12 fl oz" -> "fl oz"
 * - "4 ct / 7.5 fl oz" -> "fl oz"
 * - "16.9 fl. oz." -> "fl oz" (normaliza a "fl oz")
 * @param size - String con tamaño y unidad
 * @returns Unidad extraída y normalizada o string vacío si no se encuentra
 */
const extractSizeUnit = (size: string): string => {
  if (!size) return "";

  let unit = "";

  // Si hay un "/", buscar la unidad después del "/" (toma la unidad del tamaño total)
  if (size.includes("/")) {
    const parts = size.split("/");
    // Tomar la última parte después del "/" y limpiar espacios
    const afterSlash = parts[parts.length - 1].trim();
    // Buscar todo después del número (la unidad)
    const match = afterSlash.match(/^\d+\.?\d*\s+(.+)$/);
    unit = match ? match[1].trim() : "";
  } else {
    // Caso normal: buscar todo después del número y espacio
    const match = size.match(/^\d+\.?\d*\s+(.+)$/);
    unit = match ? match[1].trim() : "";
  }

  // Normalizar "fl. oz." a "fl oz"
  if (unit === "fl. oz." || unit === "fl.oz.") {
    return "fl oz";
  }

  return unit;
};

/**
 * Transforma un producto de Kroger a un formato simplificado
 * @param product - Producto completo de Kroger
 * @param searchTerm - Término de búsqueda por el cual se buscó el producto
 * @returns Producto simplificado con solo los campos especificados
 */
export const simplifyKrogerProduct = (
  product: KrogerProduct,
  searchTerm: string
): SimplifiedProduct => {
  const firstItem = product.items?.[0];
  const firstImage = product.images?.[0];
  const firstImageSize = firstImage?.sizes?.[0];

  const sizeString = firstItem?.size || "";
  const unitSize = extractSizeNumber(sizeString);
  const sizeFormat = extractSizeUnit(sizeString);
  const unitPrice = firstItem?.price?.regular?.toString() || "0";
  const shareUrl = firstImageSize?.url || "";

  // Inicializar transforms y trust
  const transforms: SimplifiedProduct["transforms"] = [];
  let trust = 1;

  // Si la unidad está en unitToKg o unitToLiters, agregar la transformación
  if (unitToKg.includes(sizeFormat) || unitToLiters.includes(sizeFormat)) {
    transforms.push({
      transformId: UNIT_TRANSFORMATION.id,
      transformValue: UNIT_TRANSFORMATION.value,
    });
  }

  // Multiplicar trust por cada valor de transformación en el arreglo
  trust = transforms.reduce(
    (acc, transform) => acc * transform.transformValue,
    trust
  );

  return {
    id: product.productId,
    display_name: product.description || product.receiptDescription || "",
    category: searchTerm, // Término de búsqueda por el cual se buscó
    unit_size: unitSize,
    unit_price: unitPrice,
    size_format: sizeFormat,
    share_url: shareUrl,
    fetch_date: new Date().toISOString(), // Fecha actual en formato ISO
    source: `https://api.kroger.com/v1/products?filter.term=${searchTerm}&filter.locationId=01400376`, // URL del endpoint
    trust,
    transforms,
  };
};

/**
 * Transforma un array de productos de Kroger a formato simplificado
 * @param products - Array de productos completos de Kroger
 * @param searchTerm - Término de búsqueda por el cual se buscaron los productos
 * @returns Array de productos simplificados
 */
export const simplifyKrogerProducts = (
  products: KrogerProduct[],
  searchTerm: string
): SimplifiedProduct[] => {
  return products.map((product) => simplifyKrogerProduct(product, searchTerm));
};
