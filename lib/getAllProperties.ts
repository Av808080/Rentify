import { prisma } from "./prisma";

export async function getAllProperties() {
  try {
    return await prisma.property.findMany();
  } catch (err) {
    console.log({ err });
  }
}
