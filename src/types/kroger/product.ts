export interface KrogerProduct {
  productId: string;
  productPageURI: string;
  aliasProductIds: string[];
  aisleLocations: KrogerAisleLocation[];
  brand: string;
  categories: string[];
  countryOrigin: string;
  description: string;
  alcohol: boolean;
  alcoholProof: number;
  ageRestriction: boolean;
  snapEligible: boolean;
  manufacturerDeclarations: string[];
  sweeteningMethods: KrogerSweeteningMethod;
  allergens: KrogerAllergen[];
  allergensDescription: string;
  certifiedForPassover: boolean;
  hypoallergenic: boolean;
  nonGmo: boolean;
  nonGmoClaimName: string;
  organicClaimName: string;
  receiptDescription: string;
  warnings: string;
  retstrictions: KrogerRestrictions;
  items: KrogerItem[];
  itemInformation: KrogerItemInformation;
  temperature: KrogerTemperature;
  images: KrogerImage[];
  upc: string;
  ratingsAndReviews: KrogerRatingsAndReviews;
  nutritionInformation: KrogerNutritionInformation;
}

export interface KrogerAisleLocation {
  bayNumber: string;
  description: string;
  number: string;
  numberOfFacings: string;
  sequenceNumber: string;
  side: string;
  shelfNumber: string;
  shelfPositionInBay: string;
}

export interface KrogerSweeteningMethod {
  code: string;
  name: string;
}

export interface KrogerAllergen {
  levelOfContainmentName: string;
  name: string;
}

export interface KrogerRestrictions {
  maximumOrderQuantity: number;
  minimumOrderQuantity: number;
  postalCode: string[];
  shippable: boolean;
  stateCodes: string[];
}

export interface KrogerItem {
  itemId: string;
  inventory: KrogerInventory;
  favorite: boolean;
  fulfillment: KrogerFulfillment;
  price: KrogerPrice;
  nationalPrice: KrogerPrice;
  size: string;
  soldBy: string;
}

export interface KrogerInventory {
  stockLevel: string;
}

export interface KrogerFulfillment {
  curbside: boolean;
  delivery: boolean;
  instore: boolean;
  shiptohome: boolean;
}

export interface KrogerPrice {
  regular: number;
  promo: number;
  regularPerUnitEstimate: number;
  promoPerUnitEstimate: number;
  expirationDate: KrogerDate;
  effectiveDate: KrogerDate;
}

export interface KrogerDate {
  value: string;
  timezone: string;
}

export interface KrogerItemInformation {
  depth: string;
  height: string;
  width: string;
  grossWeight: string;
  netWeight: string;
  averageWeightPerUnit: string;
}

export interface KrogerTemperature {
  indicator: string;
  heatSensitive: boolean;
}

export interface KrogerImage {
  id: string;
  perspective: string;
  default: boolean;
  sizes: KrogerImageSize[];
}

export interface KrogerImageSize {
  id: string;
  size: string;
  url: string;
}

export interface KrogerRatingsAndReviews {
  averageOverallRating: number;
  totalReviewCount: number;
}

export interface KrogerNutritionInformation {
  ingredientStatement: string;
  dailyValueIntakeReference: string;
  servingSize: KrogerServingSize;
  nutrients: KrogerNutrient[];
  preparationState: KrogerCodeName;
  servingsPerPackage: KrogerServingsPerPackage;
  nutritionalRating: string;
}

export interface KrogerServingSize {
  description: string;
  quantity: number;
  unitOfMeasure: KrogerUnitOfMeasure;
}

export interface KrogerUnitOfMeasure {
  abbreviation: string;
  code: string;
  name: string;
}

export interface KrogerNutrient {
  code: string;
  description: string;
  displayName: string;
  percentDailyIntake: number;
  quantity: number;
  precision: KrogerCodeName;
  unitOfMeasure: KrogerUnitOfMeasure;
}

export interface KrogerCodeName {
  code: string;
  name: string;
}

export interface KrogerServingsPerPackage {
  description: string;
  value: number;
}
