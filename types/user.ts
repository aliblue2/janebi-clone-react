import { Comment } from "./comment";
import { Product } from "./product";

export type User = {
  id: number;
  name: string;
  role: string;
  email: string;
};

export type OrderItem = {
  product: Product;
  count: number;
};

export type Profile = {
  user: User;
  comments: Comment[];
  orders: OrderItem[];
};
