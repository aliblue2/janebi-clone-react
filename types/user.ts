import { Comment } from "./comment";
import { OrderItem, SubmittedOrder } from "./order";

export type User = {
  id: number;
  name: string;
  role: string;
  email: string;
};

export type Profile = {
  user: User;
  comments: Comment[];
  cart: OrderItem[];
  order_history: SubmittedOrder[];
};
