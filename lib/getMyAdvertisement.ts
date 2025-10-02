import { getAuth } from "./getAuth";
import { prisma } from "./prisma";

export async function getMyAdvertisement() {
  try {
    const user = await getAuth();
    if (!user) return null;
    return await prisma.property.findMany({ where: { ownerId: user?.id }  });
  } catch (err) {
    console.log({ err });
  }
}
