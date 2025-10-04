import { getAuth } from "./getAuth";
import { prisma } from "./prisma";

export async function getAllVisitRequests() {
  try {
    const user = await getAuth();
    return await prisma.visitRequest.findMany({
      where: {
        Property: {
          ownerId: user?.id,
        },
      },
      include: {
        Property: {
          select: {
            number_of_bedrooms: true,
            area: true,
            district: true,
          },
        },
        user: {
          select: {
            avatar: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
    });
  } catch (err) {
    console.log({ err });
  }
}

export async function getNumberOfVisitRequests() {
  try {
    const user = await getAuth();
    return await prisma.visitRequest.aggregate({
      _count: true,
      where: {
        status: "pending",
        Property: {
          ownerId: user?.id,
        },
      },
    });
  } catch (err) {
    console.log({ err });
  }
}
