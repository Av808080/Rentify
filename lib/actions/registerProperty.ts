"use server";
import { prisma } from "../prisma";
import { getAuth } from "../getAuth";
import { Data } from "@/types/stepProps.type";
import { redirect } from "next/navigation";

export async function registerProperty(data: Data) {
  const user = await getAuth();
  if (user) {
    await prisma.property.create({
      data: {
        ...data,
        ownerId: user.id,
      },
    });
    redirect("/")
  }
}
