import { MercadonaCategoryProduct } from "./category";

/**
 * Producto simplificado con solo los campos necesarios
 */
export interface SimplifiedProduct {
  id: string;
  display_name: string;
  category: string; // ID de la categoría por la cual se buscó en el endpoint
  unit_size: number;
  unit_price: string;
  reference_format: string;
  size_format: string;
  share_url: string;
}
