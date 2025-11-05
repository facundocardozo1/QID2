import axios from "axios";
import { MercadonaCategoryResponse } from "../types/mercadona/category";
import { MercadonaProduct } from "../types/mercadona/product";

const MERCADONA_API_URL = "https://tienda.mercadona.es/api/";

const axiosInstance = axios.create({
  baseURL: MERCADONA_API_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 30000,
});

export const getMercadonaCategory = async (
  categoryId: string
): Promise<MercadonaCategoryResponse | null> => {
  try {
    const response = await axiosInstance.get<MercadonaCategoryResponse>(
      `categories/${categoryId}/`
    );
    return response.data;
  } catch (error: any) {
    console.error("Error en getMercadonaCategory:", error.message || error);
    return null;
  }
};

export const getMercadonaProduct = async (
  productId: string
): Promise<MercadonaProduct | null> => {
  try {
    const response = await axiosInstance.get<MercadonaProduct>(
      `products/${productId}/`
    );
    return response.data;
  } catch (error: any) {
    console.error("Error en getMercadonaProduct:", error.message || error);
    return null;
  }
};
