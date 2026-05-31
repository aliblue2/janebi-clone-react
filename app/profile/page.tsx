import Landing from "@/components/profile/Landing";
import { GetUserToken } from "@/lib/tokens";
import { GetUserProfile } from "@/requests/GetUserProfile";
import { redirect } from "next/navigation";
import React from "react";

const page = async () => {
  const { accessToken } = await GetUserToken();

  if (!accessToken) {
    redirect("/auth");
  }

  const profile = await GetUserProfile(accessToken);

  return <Landing profile={profile} />;
};

export default page;
