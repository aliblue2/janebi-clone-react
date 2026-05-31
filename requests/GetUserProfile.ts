import { Profile } from "@/types/user";

export const GetUserProfile = async (accessToken: string) => {
  const response = await fetch(`${process.env.BASE_URL}profile`, {
    cache: "no-store",
    headers: {
      Authorization: accessToken,
    },
  });

  if (!response.ok) {
    throw new Error("cant get user profile from server");
  }

  const { profile } = await response.json();

  return profile as Profile;
};
