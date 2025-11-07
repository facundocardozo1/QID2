import { MercadonaCategoryProduct } from "./category";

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
  confianza: number;
}
