import { Product } from "./product";

export type OrderItem = {
  product: Product;
  count: number;
};

export type SubmittedOrder = {
  id: number;
  user_email: string;
  submitted_at: string;
  items: OrderItem[];
};
