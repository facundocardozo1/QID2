import axios from "axios";
import {
  KrogerProductsResponse,
  KrogerTokenResponse,
} from "../types/responses/kroger";
import { SimplifiedProduct } from "../types/mercadona/simplifiedProduct";
import { simplifyKrogerProducts } from "../utils/productTransform";

const KROGER_API_URL = "https://api.kroger.com/v1/";
const KROGER_TOKEN =
  "eyJhbGciOiJSUzI1NiIsImprdSI6Imh0dHBzOi8vYXBpLmtyb2dlci5jb20vdjEvLndlbGwta25vd24vandrcy5qc29uIiwia2lkIjoiWjRGZDNtc2tJSDg4aXJ0N0xCNWM2Zz09IiwidHlwIjoiSldUIn0.eyJhdWQiOiJpZGF0b3MyLWJiYzl5dHM4IiwiZXhwIjoxNzYyNDc2NDM0LCJpYXQiOjE3NjI0NzQ2MjksImlzcyI6ImFwaS5rcm9nZXIuY29tIiwic3ViIjoiNWM3NmZhNGYtODBhNC01NjQzLWI5NTAtMmRkN2ZhZDE0YWJmIiwic2NvcGUiOiJwcm9kdWN0LmNvbXBhY3QiLCJhdXRoQXQiOjE3NjI0NzQ2MzQ4MjUyMDMyMjQsImF6cCI6ImlkYXRvczItYmJjOXl0czgifQ.SehoGifHFx6mj5OExCWs_mHtmIf0ZXDLOsVGc3uS5K32ckuUZqLjVpR_Aa8qg0ZE4sUOPgmKRro3Rs9sGt5C_vAcBLbxmaAXh7EqNYUDO1JuFWYmCH6I_fe2Ia4kUoDp1cmh8BlIJlBMxC-TNzUUraTj4pxZKdMkUMF_7L86li8K8-MLT5LSyUBfRC7fV1a6pDG0X4rvfMGTFSifJzKp37xZqenZicEoPxYy_nMMS0VFZQLkS6JiZr9uwomq8Ha-qx5fpAki_hXS3JzY0joYGM_jjavQM-N1YxeOZ6k9H_VeIIj8uzb7C4mV1tgS4afgnQQ_L0lqCFHzQ9EnIDfquQ";
const KROGER_BASIC_AUTH =
  "aWRhdG9zMi1iYmM5eXRzODo5QldoMm51THBhejBGemxHeGJ4b1FEaGtob2NPRXFMR2RCZVNNWDdM";

const axiosInstance = axios.create({
  baseURL: KROGER_API_URL,
  timeout: 30000,
});

export const getKrogerProducts = async (
  term: string,
  token: string
): Promise<SimplifiedProduct[] | null> => {
  try {
    const response = await axiosInstance.get<KrogerProductsResponse>(
      `products?filter.term=${term}&filter.locationId=01400376`,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.data || !response.data.data) {
      return null;
    }

    // Filtrar productos que tengan "ct" en el size (ej: "4 ct", "12 ct")
    const filteredProducts = response.data.data.filter((product) => {
      const firstItem = product.items?.[0];
      const size = firstItem?.size || "";
      // Descartar si el size termina en "ct" o tiene el patrón "{number} ct"
      return !size.match(/\d+\s*ct$/i);
    });

    // Simplificar los productos usando el término de búsqueda
    const simplifiedProducts = await simplifyKrogerProducts(
      filteredProducts,
      term
    );

    return simplifiedProducts;
  } catch (error: any) {
    console.error("Error en getKrogerProducts:", error.message || error);
    return null;
  }
};

export const getKrogerToken = async (): Promise<string | null> => {
  try {
    const response = await axiosInstance.post<KrogerTokenResponse>(
      "connect/oauth2/token",
      "grant_type=client_credentials&scope=product.compact",
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${KROGER_BASIC_AUTH}`,
        },
      }
    );

    return response.data.access_token;
  } catch (error: any) {
    console.error("Error en getKrogerToken:", error.message || error);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    return null;
  }
};
