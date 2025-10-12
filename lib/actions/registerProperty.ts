"use server";
import { prisma } from "../prisma";
import { getAuth } from "../getAuth";
import { PropertySchema } from "@/schemas/property.schema";
import { convertZodErrorsToString } from "@/helper/convertZodErrorsToString";
import { type Property } from "@/types/Property.type";

type Errors = { [key in keyof Property]: string };

export async function registerProperty(_data: Property) {
  try {
    const user = await getAuth();
    if (user) {
      const { error, data } = PropertySchema.safeParse(_data);
      if (error)
        return {
          errors: { ...convertZodErrorsToString(error) } as Errors,
          ack: 0,
        };
      await prisma.property.create({
        data: {
          ...data,
          ownerId: user.id,
        },
      });
    }
    return { errors: {} as Errors, ack: 1 };
  } catch (err) {
    console.log({ err });
    return {
      ack: -1,
    };
  }
}