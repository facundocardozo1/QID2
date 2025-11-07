export type TransformationId = "unit_transformation" | "price_transformation";

export interface Transformation {
  id: TransformationId;
  value: number;
}
