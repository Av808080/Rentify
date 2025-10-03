"use server";
import { revalidatePath } from "next/cache";
import { getAuth } from "../getAuth";
import { prisma } from "../prisma";

export async function deleteProperty(propertyId: string) {
  if (!propertyId) return 0;
  try {
    const user = await getAuth();
    if (!user) return 0;
    const res = await prisma.property.deleteMany({
      where: { id: propertyId, ownerId: user?.id },
    });
    console.log({ res });
    revalidatePath("/dashboard?mode=my-advertisement");
    return 1;
  } catch (err) {
    console.log({ err });
    return 0;
  }
}
