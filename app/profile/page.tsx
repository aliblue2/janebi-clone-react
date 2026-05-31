import Landing from "@/components/profile/Landing";
import { GetUserToken } from "@/lib/tokens";
import {
  GetUserProfile,
  ProfileFetchError,
} from "@/requests/GetUserProfile";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const page = async () => {
  const { accessToken } = await GetUserToken();

  if (!accessToken) {
    redirect("/auth");
  }

  try {
    const profile = await GetUserProfile(accessToken);
    return <Landing profile={profile} />;
  } catch (error) {
    if (error instanceof ProfileFetchError) {
      if (error.status === 401) {
        redirect("/auth");
      }

      return (
        <div className="flex flex-col items-start justify-start gap-4 rounded-xl bg-white p-6 shadow-sm">
          <h6 className="text-xl font-medium text-red-500">
            بارگذاری پروفایل با خطا مواجه شد
          </h6>
          <p className="text-gray-600">{error.message}</p>
          <Link href="/" className="text-primary hover:underline">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      );
    }

    throw error;
  }
};

export default page;
