"use server";
import { revalidatePath } from "next/cache";
import { getAuth } from "../getAuth";
import { prisma } from "../prisma";

export async function saveProperty(propertyId: string) {
  try {
    const user = await getAuth();
    if (!user) return null;
    const userId = user.id;

    const p = await prisma.favorite.findFirst({
      where: {
        propertyId,
        userId,
      },
    });
    if (p)
      await prisma.favorite.deleteMany({
        where: { propertyId, userId },
      });
    else await prisma.favorite.create({ data: { propertyId, userId } });
    revalidatePath("/dashboard")
  } catch (err) {
    console.log({ err });
  }
}
