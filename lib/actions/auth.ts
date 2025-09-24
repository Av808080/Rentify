"use server";
import { redirect } from "next/navigation";
import { prisma } from "../prisma";
import { comparePassword, hashPassword } from "@/helper/hashPassword";
import { clearAccessToken, setAccessToken } from "@/helper/accessToken";
import { createToken } from "@/helper/token";
import { AuthMode } from "@/types/AuthMode";
import { prevState } from "@/types/prevState.type";

export async function login(mode: AuthMode, _: prevState, formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const phone = formData.get("phone") as string;
  const password = formData.get("password") as string;
  const acceptedRules = !!(formData.get("rulesAccepted") as string);
  const errors = {
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    acceptedRules: "",
  };
  const values = { firstName, lastName, phone, password, acceptedRules };
  if (mode === "register") {
    if (!firstName || firstName.trim().length < 3)
      return {
        values,
        errors: {
          ...errors,
          firstName: "نام باید حداقل 3 حرف باشد.",
        },
      };
    if (!lastName || lastName.trim().length < 3)
      return {
        values,
        errors: {
          ...errors,
          lastName: "نام باید حداقل 3 حرف باشد.",
        },
      };
    if (
      !phone ||
      phone.trim().length !== 11 ||
      !phone.startsWith("09") ||
      /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/.test(phone) ||
      isNaN(+phone)
    )
      return {
        values,
        errors: {
          ...errors,
          phone: "شماره معتبر نمیباشد.",
        },
      };
    if (!password || password.trim().length < 8)
      return {
        values,
        errors: {
          ...errors,
          password: "رمزعبور باید حداقل 8 حرف باشد.",
        },
      };
    if (!acceptedRules)
      return {
        values,
        errors: {
          ...errors,
          acceptedRules: "برای ثبت نام لازم است قوانین را تایید کنید.",
        },
      };
    try {
      const isExistedUser = await prisma.user.findFirst({
        where: {
          phone,
        },
      });
      if (isExistedUser)
        return {
          values,
          errors: {
            ...errors,
            phone: "این شماره قبلا ثبت شده است.",
          },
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
        ack: 2,
      };
    }
    // redirect("/");
  } // End of Register

  if (mode === "login") {
    if (
      !phone ||
      phone.trim().length !== 11 ||
      !phone.startsWith("09") ||
      /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/.test(phone) ||
      isNaN(+phone)
    )
      return {
        values,
        errors: {
          ...errors,
          phone: "شماره معتبر نمیباشد.",
        },
      };
    if (!password || password.trim().length < 8)
      return {
        values,
        errors: {
          ...errors,
          password: "رمزعبور نامعتبر است.",
        },
      };

    try {
      const existedUser = await prisma.user.findUnique({ where: { phone } });
      if (!existedUser)
        return {
          values,
          errors: {
            ...errors,
            phone: "کاربری با این شماره وجود ندارد.",
          },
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
            password: "رمزعبور نامعتبر است.",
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
