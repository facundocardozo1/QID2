import { KrogerProduct } from "../kroger/product";

export interface KrogerProductsResponse {
  data: KrogerProduct[];
  meta: Record<string, unknown>;
}

export interface KrogerTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
}
