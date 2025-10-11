"use server";
import { redirect } from "next/navigation";
import { prisma } from "../prisma";
import { comparePassword, hashPassword } from "@/helper/hashPassword";
import { clearAccessToken, setAccessToken } from "@/helper/accessToken";
import { createToken } from "@/helper/token";
import { convertZodErrorsToString } from "@/helper/convertZodErrorsToString";
import { AuthMode } from "@/types/AuthMode";
import { prevState } from "@/types/prevState.type";
import {
  LoginUserSchema,
  RegisterUserSchema,
  UserInputFields,
} from "@/schemas/user.Schema";

export async function login(mode: AuthMode, _: prevState, formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const phone = formData.get("phone") as string;
  const password = formData.get("password") as string;
  const acceptedRules = !!(formData.get("rulesAccepted") as string);
  const values: UserInputFields = {
    firstName,
    lastName,
    phone,
    password,
    acceptedRules,
  };
  const errors = {
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    acceptedRules: "",
  };
  if (mode === "register") {
    try {
      const { error } = await RegisterUserSchema.safeParseAsync(values);
      if (error)
        return {
          values,
          errors: { ...errors, ...convertZodErrorsToString(error) },
        };
      const hashedPassword = await hashPassword(password);
      const res = await prisma.user.create({
        data: {
          firstName,
          lastName,
          phone,
          password: hashedPassword,
        },
      });
      await setAccessToken(createToken({ ...res, password }));
      return {
        values,
        errors,
        ack: 1,
      };
    } catch (err) {
      console.log({ err });
      return {
        values,
        errors,
        ack: 0,
      };
    }
  } // End of Register

  if (mode === "login") {
    try {
      const { error } = await LoginUserSchema.safeParseAsync({
        phone,
        password,
      });
      if (error)
        return {
          values,
          errors: { ...errors, ...convertZodErrorsToString(error) },
        };
      const existedUser = await prisma.user.findUnique({ where: { phone } });
      if (!existedUser)
        return {
          values,
          errors: { ...errors, phone: "کاربری با این شماره وجود ندارد." },
        };
      const isPasswordValid = await comparePassword(
        existedUser.password,
        password
      );
      if (!isPasswordValid)
        return {
          values,
          errors: {
            ...errors,
            password: "رمزعبور صحیح نمیباشد.",
          },
        };
      await setAccessToken(createToken({ ...existedUser, password }));
      return {
        values,
        errors,
        ack: 1,
      };
    } catch (err) {
      console.log({ err });
      return {
        values,
        errors,
        ack: 0,
      };
    }
  } // End of login
}

export async function logout() {
  await clearAccessToken();
  redirect("/auth?mode=login");
}
