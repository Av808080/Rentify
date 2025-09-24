import jwt from "jsonwebtoken";
import { getAccessToken } from "@/helper/accessToken";
import { User } from "@/types/user.type";

export async function getAuth() {
  const accessToken = await getAccessToken();
  if (!accessToken) return null;
  return jwt.decode(accessToken) as User;
}
