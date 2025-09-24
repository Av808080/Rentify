"use server";
import { cookies } from "next/headers";

const ACCESS_TOKEN = "AccessToken";

export async function setAccessToken(value: string) {
  (await cookies()).set({
    name: ACCESS_TOKEN,
    value,
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    // maxAge: 1 * 60 * 60,
  });
}

export async function getAccessToken() {
  return (await cookies()).get(ACCESS_TOKEN)?.value;
}

export async function clearAccessToken() {
  (await cookies()).delete(ACCESS_TOKEN);
}
