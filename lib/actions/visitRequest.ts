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
    const availableRequest = await prisma.visitRequest.findFirst({
      where: {
        propertyId,
        userId: user.id,
        OR: [
          { status: "accepted" },
          {
            status: "pending",
          },
          {
            status: "rejected",
            visitedDate: date,
          },
        ],
      },
      select: {
        status: true,
        visitedDate: true,
      },
    });
    if (availableRequest) {
      if (availableRequest.status === "accepted")
        return {
          ack: false,
          message: `تاریخ ${availableRequest.visitedDate} توسط شما و مالک برای این ملک تایید شده است.`,
        };
      if (availableRequest.status === "pending")
        return {
          ack: false,
          message: `امکان انتخاب تاریخ وجود ندارد.\n تاریخ ${availableRequest.visitedDate} از قبل انتخاب شده است و توسط مالک درحال بررسی است.`,
        };
      if (availableRequest.status === "rejected")
        return {
          ack: false,
          message: `تاریخ ${availableRequest.visitedDate} توسط مالک قبلا رد شده است\n تاریخ دیگری را انتخاب نمایید`,
        };
    }
    await prisma.visitRequest.create({
      data: {
        visitedDate: date,
        propertyId,
        userId: user.id,
      },
    });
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

export async function acceptVisitRequest(
  propertyId: string,
  userId: string,
  selectedDate: string
) {
  try {
    const user = await getAuth();
    await prisma.visitRequest.update({
      where: {
        Property: {
          ownerId: user?.id,
        },
        propertyId_userId_visitedDate: {
          propertyId,
          userId,
          visitedDate: selectedDate,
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

export async function rejectVisitRequest(
  propertyId: string,
  userId: string,
  selectedDate: string
) {
  try {
    const user = await getAuth();
    await prisma.visitRequest.update({
      where: {
        Property: {
          ownerId: user?.id,
        },
        propertyId_userId_visitedDate: {
          propertyId,
          userId,
          visitedDate: selectedDate,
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

export async function cancelVisitRequest(propertyId: string) {
  try {
    const user = await getAuth();
    if (!user) return;
    await prisma.visitRequest.deleteMany({
      where: {
        propertyId,
        userId: user.id,
      },
    });
    // return 1
  } catch (err) {
    console.log({ err });
  }
  revalidatePath("/dashboard?mode=visit-request");
}
