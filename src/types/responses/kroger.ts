import { KrogerProduct } from "../kroger/product";

export interface KrogerProductsResponse {
  data: KrogerProduct[];
  meta: Record<string, unknown>;
}
