import { prisma } from "./prisma";

export async function getAllProperties() {
  try {
    return await prisma.property.findMany();
  } catch (err) {
    console.log({ err });
  }
}

export async function getNewProperties(){
  try {
    return await prisma.property.findMany({
      take:8
    });
  } catch (err) {
    console.log({ err });
  }
}