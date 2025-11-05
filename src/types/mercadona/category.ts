import { MercadonaPriceInstructions } from "./product";

export interface MercadonaCategoryResponse {
  id: number;
  name: string;
  order: number;
  layout: number;
  published: boolean;
  is_extended: boolean;
  categories?: MercadonaSubcategory[];
}

export interface MercadonaSubcategory {
  id: number;
  name: string;
  order: number;
  layout: number;
  published: boolean;
  is_extended: boolean;
  image: string | null;
  subtitle: string | null;
  products?: MercadonaCategoryProduct[];
}

export interface MercadonaCategoryProduct {
  id: string;
  slug: string;
  limit: number;
  badges: {
    is_water: boolean;
    requires_age_check: boolean;
  };
  status: string | null;
  packaging: string;
  published: boolean;
  share_url: string;
  thumbnail: string;
  categories: {
    id: number;
    name: string;
    level: number;
    order: number;
  }[];
  display_name: string;
  unavailable_from: string | null;
  price_instructions: MercadonaPriceInstructions;
  unavailable_weekdays: number[];
}
