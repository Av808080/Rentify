import { prisma } from "./prisma";
import { getAuth } from "./getAuth";

export async function getSavedAdvertisementIds() {
  try {
    const user = await getAuth();
    if (!user) return null;
    return await prisma.favorite.findMany({
      where: { userId: user.id },
      select: { propertyId: true },
    });
  } catch (err) {
    console.log({ err });
  }
}

export async function getSavedAdvertisement() {
  try {
    const user = await getAuth();
    if (!user) return null;
    return (
      (await prisma.favorite.findMany({
        where: { userId: user.id },
        omit: { userId: true },
        include: { property: true },
      })) || []
    );
  } catch (err) {
    console.log({ err });
  }
}
