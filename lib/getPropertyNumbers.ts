import { PropertyType } from "@/types/filterOption.type";
import { prisma } from "./prisma";

export async function getNumberOfProperties(type: PropertyType) {
  try {
    return await prisma.property.aggregate({
      where: {
        type,
      },
      _count: true,
    });
  } catch (err) {
    console.log({ err });
  }
}
