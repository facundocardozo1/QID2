export type TransformationId =
  | "unit_transformation"
  | "price_transformation"
  | "name_transformation";

export interface Transformation {
  id: TransformationId;
  value: number;
}
