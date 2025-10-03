import { prisma } from "./prisma";

export async function getPropertyById(id: string) {
  try {
    return await prisma.property.findUnique({
      where: { id },
      include: {
        owner: true,
      },
    });
  } catch (err) {
    console.log({ err });
  }
}
