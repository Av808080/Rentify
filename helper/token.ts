import jwt from "jsonwebtoken";
import { User } from "@/types/user.type";

export function createToken(payload:User) {
  return jwt.sign(payload, process.env.SECRET_KEY || "***");
}