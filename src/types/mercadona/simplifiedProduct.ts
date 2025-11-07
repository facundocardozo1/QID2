import { MercadonaCategoryProduct } from "./category";
import { TransformationId } from "../transformation";

/**
 * Objeto de transformación en el arreglo de transforms
 */
export interface ProductTransform {
  transformId: TransformationId;
  transformValue: number;
}

/**
 * Producto simplificado con solo los campos necesarios
 */
export interface SimplifiedProduct {
  id: string;
  display_name: string;
  category: string; // Nombre de la categoría del producto
  unit_size: number;
  unit_price: string;
  size_format: string;
  share_url: string;
  fetch_date: string; // Fecha en formato ISO cuando se obtuvieron los datos
  source: string; // URL del endpoint de donde provienen los datos
  trust: number;
  transforms: ProductTransform[];
}
