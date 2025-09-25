"use server";
import { getAuth } from "../getAuth";
import { prisma } from "../prisma";
import { createToken } from "@/helper/token";
import { hashPassword } from "@/helper/hashPassword";
import { setAccessToken } from "@/helper/accessToken";
import { PrevStateProfile } from "@/types/prevState.type";


export async function editProfile(_: PrevStateProfile, formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const phone = formData.get("phone") as string;
  const password = formData.get("password") as string;
  const email = formData.get("email") as string;
  const job = formData.get("job") as string;
  const errors = {
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    email: "",
  };
  const values = { firstName, lastName, phone, password, email, job };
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
  if (email)
    if (!/[A-Z0-9._%+-]+@[A-Z0-9-]+.+.[A-Z]{2,4}/gim.test(email))
      return {
        values,
        errors: {
          ...errors,
          email: "فرمت ایمیل نامعتبر است.",
        },
      }; //End of Validation
  try {
    const user = await getAuth();
    if (!user)
      return {
        values,
        errors,
        ack: 0,
      };
    if (phone !== user.phone) {
      const existedPhone = await prisma.user.findUnique({ where: { phone } });
      if (existedPhone)
        return {
          values,
          errors: {
            ...errors,
            phone: "کاربری با این شماره از قبل وجود دارد.",
          },
        };
    }
    const _password = await hashPassword(password);
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        firstName,
        lastName,
        phone,
        password: _password,
        job,
        email,
      },
    });
    await setAccessToken(createToken({ ...updatedUser, password }));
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
}

export async function changeAvatar(avatarUrl: string) {
  if (!avatarUrl)
    return {
      ack: 0,
    };
  try {
    const user = await getAuth();
    if (!user) return { ack: 0 };
    await prisma.user.update({
      where: { id: user.id },
      data: { avatar: avatarUrl },
    });
    await setAccessToken(createToken({ ...user, avatar: avatarUrl }));
    return { ack: 1 };
  } catch (err) {
    console.log({ err });
    return { ack: 0 };
  }
}

export async function deleteAvatar() {
  try {
    const user = await getAuth();
    if (!user)
      return {
        ack: 0,
      };
    await prisma.user.update({ where: { id: user.id }, data: { avatar: "" } });
    await setAccessToken(createToken({ ...user, avatar: "" }));
    return {
      ack: 1,
    };
  } catch (err) {
    console.log({ err });
    return {
      ack: 0,
    };
  }
}
