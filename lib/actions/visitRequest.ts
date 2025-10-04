"use server";
import { revalidatePath } from "next/cache";
import { getAuth } from "../getAuth";
import { prisma } from "../prisma";

export async function setVisitRequest(propertyId: string, date: string) {
  try {
    const user = await getAuth();
    if (!user)
      return {
        ack: false,
        message: `شما به این منبع دسترسی ندارید.`,
      };
    const isRequestExistedBefore = await prisma.visitRequest.findUnique({
      where: {
        propertyId_userId: {
          propertyId,
          userId: user.id,
        },
      },
    });
    if (isRequestExistedBefore)
      return {
        ack: false,
        message: `تاریخ ${isRequestExistedBefore.visitedDate} برای این ملک از قبل رزرو شده است.`,
      };

    const res = await prisma.visitRequest.create({
      data: {
        visitedDate: date,
        propertyId,
        userId: user.id,
      },
    });
    console.log({ res });
    return {
      ack: true,
    };
  } catch (err) {
    console.log({ err });
    return {
      ack: false,
      message: `خطایی در پشت صحنه رخ داد.\nدقایقی دیگر امتحان کنید.`,
    };
  }
}

export async function acceptVisitRequest(propertyId: string, userId: string) {
  try {
    const user = await getAuth();
    await prisma.visitRequest.update({
      where: {
        Property: {
          ownerId: user?.id,
        },
        propertyId_userId: {
          propertyId,
          userId,
        },
      },
      data: {
        status: "accepted",
      },
    });
  } catch (err) {
    console.log({ err });
  }
  revalidatePath("/dashboard?mode=visit-request");
}

export async function rejectVisitRequest(propertyId: string, userId: string) {
  try {
    const user = await getAuth();
    await prisma.visitRequest.update({
      where: {
        Property: {
          ownerId: user?.id,
        },
        propertyId_userId: {
          propertyId,
          userId,
        },
      },
      data: {
        status: "rejected",
      },
    });
  } catch (err) {
    console.log({ err });
  }
  revalidatePath("/dashboard?mode=visit-request");
}
