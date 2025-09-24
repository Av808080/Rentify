import bcrypt from "bcryptjs";

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 12);
}

export async function comparePassword(
  hashedPassword: string,
  originalPassword: string
) {
  return await bcrypt.compare(originalPassword, hashedPassword);
}
