import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const RegisterUserSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .nonempty("نام نمیتواند خالی باشد.")
      .min(3, "نام باید حداقل 3 حرف باشد."),
    lastName: z
      .string()
      .trim()
      .nonempty("نام خانوادگی نمیتواند خالی باشد.")
      .min(3, "نام خانوادگی باید حداقل 3 حرف باشد."),
    phone: z
      .string()
      .trim()
      .startsWith("09", "فرمت نامعتبر شماره موبایل")
      .regex(/^09[01239]\d{8}$/, "فرمت نامعتبر شماره موبایل"),
    password: z.string().trim().min(8, "رمزعبور باید حداقل 8 کاراکتر باشد."),
    acceptedRules: z
      .boolean()
      .refine((val) => val === true, { error: "قوانین را تایید نکرده اید." }),
  })
  .superRefine(async (data, ctx) => {
    if(ctx.issues.length)
        return    
    const existedUser = await prisma.user.findUnique({
      where: { phone: data.phone },
    });
    if (existedUser)
      ctx.addIssue({
        path: ["phone"],
        code: "custom",
        message: "این شماره قبلا در سیستم ثبت شده است.",
      });
  });

export type UserInputFields = z.infer<typeof RegisterUserSchema>;

export const LoginUserSchema = z
  .object({
    password: z.string().trim().min(8, "رمزعبور صحیح نمیباشد."),
    phone: z
      .string()
      .regex(/^09[01239]\d{8}$/, "فرمت شماره موبایل صحیح نمیباشد."),
  })
