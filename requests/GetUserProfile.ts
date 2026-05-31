import { Profile } from "@/types/user";
import { SubmittedOrder } from "@/types/order";

export class ProfileFetchError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const normalizeOrderHistory = (orderHistory: unknown): SubmittedOrder[] => {
  if (!Array.isArray(orderHistory)) {
    return [];
  }

  return orderHistory.map((order) => {
    const record = order as SubmittedOrder & { Items?: SubmittedOrder["items"] };
    return {
      ...record,
      items: record.items ?? record.Items ?? [],
    };
  });
};

export const GetUserProfile = async (accessToken: string): Promise<Profile> => {
  const response = await fetch(`${process.env.BASE_URL}profile`, {
    cache: "no-store",
    headers: {
      Authorization: accessToken.trim(),
    },
  });

  let data: Record<string, unknown> = {};

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new ProfileFetchError(
      (data.message as string) || "cant get user profile from server",
      response.status,
    );
  }

  const profileData = (data.profile ?? data) as Record<string, unknown>;
  const user = (profileData.user ?? profileData.User) as Profile["user"] | undefined;

  if (!user) {
    throw new ProfileFetchError("invalid profile response from server", response.status);
  }

  const orderHistory =
    profileData.order_history ??
    profileData.orderHistory ??
    profileData.OrderHistory ??
    [];

  const cart =
    profileData.cart ??
    profileData.Cart ??
    profileData.orders ??
    profileData.Orders ??
    [];

  return {
    user,
    comments: (profileData.comments ?? profileData.Comments ?? []) as Profile["comments"],
    cart: Array.isArray(cart) ? cart : [],
    order_history: normalizeOrderHistory(orderHistory),
  };
};
