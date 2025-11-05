export interface MercadonaProduct {
  id: string;
  ean: string;
  slug: string;
  brand: string;
  limit: number;
  badges: {
    is_water: boolean;
    requires_age_check: boolean;
  };
  origin: string | null;
  photos: MercadonaPhoto[];
  status: string | null;
  details: MercadonaProductDetails;
  is_bulk: boolean;
  packaging: string;
  published: boolean;
  share_url: string;
  thumbnail: string;
  categories: MercadonaCategory[];
  extra_info: (string | null)[];
  display_name: string;
  unavailable_from: string | null;
  is_variable_weight: boolean;
  price_instructions: MercadonaPriceInstructions;
  unavailable_weekdays: number[];
  nutrition_information: MercadonaNutritionInformation;
}

export interface MercadonaPhoto {
  zoom: string;
  regular: string;
  thumbnail: string;
  perspective: number;
}

export interface MercadonaProductDetails {
  brand: string;
  origin: string | null;
  suppliers: string[];
  legal_name: string | null;
  description: string;
  counter_info: string | null;
  danger_mentions: string | null;
  alcohol_by_volume: string | null;
  mandatory_mentions: string | null;
  production_variant: string | null;
  usage_instructions: string | null;
  storage_instructions: string | null;
}

export interface MercadonaCategory {
  id: number;
  level: number;
  order: number;
  name: string;
  categories?: MercadonaCategory[];
}

export interface MercadonaPriceInstructions {
  iva: string | null;
  is_new: boolean;
  is_pack: boolean;
  pack_size: number | null;
  unit_name: string | null;
  unit_size: number;
  bulk_price: string;
  unit_price: string;
  approx_size: boolean;
  size_format: string;
  total_units: number | null;
  unit_selector: boolean;
  bunch_selector: boolean;
  drained_weight: string | null;
  selling_method: number;
  price_decreased: boolean;
  reference_price: string;
  min_bunch_amount: number;
  reference_format: string;
  previous_unit_price: string | null;
  increment_bunch_amount: number;
}

export interface MercadonaNutritionInformation {
  allergens: string | null;
  ingredients: string | null;
}
