import { z } from "zod";
export const PropertySchema = z
  .object({
    number_of_bedrooms: z
      .number("این فیلد الزامی است.")
      .nonnegative("تعداد اتاق نمیتواند منفی باشد."),
    district: z
      .string("این فیلد الزامی است.")
      .trim()
      .min(3, "محله حداقل باید 3 حرف باشد.")
      .max(20, "نام محله  باید حداکثر 20 حرف باشد."),
    address: z
      .string("این فیلد الزامی است.")
      .trim()
      .min(3, "آدرس حداقل 3 حرفی است. ")
      .max(100, "آدرس حاکثر 100 حرف میتواند باشد."),

    type: z.enum(
      ["Apartment", "Villa_Apartment", "Villa"],
      "این فیلد الزامی است."
    ),
    is_empty: z.boolean(),
    facilities: z.array(z.string()),
    lng: z
      .float32("موقعیت جغرافیایی روی نقشه انتخاب نشده است.")
      .positive("موقعیت جغرافیایی روی نقشه به درستی انتخاب نشده است."),
    lat: z
      .float32("موقعیت جغرافیایی روی نقشه انتخاب نشده است.")
      .positive("موقعیت جغرافیایی روی نقشه به درستی انتخاب نشده است."),
    area: z
      .number("این فیلد الزامی است.")
      .gt(20, "امکان ثبت ملک زیر 20 متری وجود ندارد."),
    infrastructure_area: z
      .number("این فیلد الزامی است.")
      .gt(20, "امکان ثبت ملک با زیر بنای کمتر از 20 متر وجود ندارد."),
    construction_year: z
      .number("این فیلد الزامی است.")
      .gte(1300, "سال ساخت حداقل باید از 1300 شروع شود.")
      .lt(
        +new Date().toLocaleDateString("fa-IR-u-nu-latn").slice(0, 4) || 1404,
        "سال ساخت نمیتواند در آینده باشد."
      ),
    descriptions: z
      .string("این فیلد الزامی است.")
      .trim()
      .nonempty("این فیلد الزامی است.")
      .max(1000),
    imageUrls: z.array(z.string()).optional(),
    rent_value: z.coerce
      .bigint("این فیلد الزامی است.")
      .nonnegative("مقدار اجاره باید مثبت باشد."),
    mortgage_value: z.coerce
      .bigint("این فیلد الزامی است.")
      .nonnegative("مقدار رهن نمیتواند منفی باشد."),
    city: z.enum(["Tehran", "Karaj"], "این فیلد الزامی است."),
    floor: z
      .number("شماره طبقه وارد نشده است.")
      .nonnegative("شماره طبقه نمیتواند منفی باشد.")
      .optional(),
    apartment_per_floor: z
      .number("این فیلد الزامی است.")
      .positive("تعداد واحد در هر طبقه باید مثبت باشد.")
      .max(20)
      .optional(),
    all_floors: z
      .number("این فیلد الزامی است.")
      .positive("تعداد طبقات باید مثبت باشد.")
      .optional(),
    geoLocation: z.enum(["North", "South"], "این فیلد الزامی است.").optional(),
  })
  .superRefine((data, ctx) => {
    console.log({ data });
    console.log("RUNUNUNU");
    if (data.infrastructure_area < data.area)
      ctx.addIssue({
        code: "custom",
        path: ["infrastructure_area"],
        message: "متراژ زیربنا نمیتواند از متراژ بنا کوچکتر باشد.",
      });
    if (data.type === "Apartment" && !data.floor)
      ctx.addIssue({
        code: "custom",
        path: ["floor"],
        message: "شماره طبقه وارد نشده است.",
      });
    if (data.type === "Apartment" && !data.all_floors)
      ctx.addIssue({
        code: "custom",
        path: ["all_floors"],
        message: "تعداد کل طبقات وارد نشده است.",
      });
    if (data.type === "Apartment" && !data.apartment_per_floor)
      ctx.addIssue({
        code: "custom",
        path: ["apartment_per_floor"],
        message: "تعداد آپارتمان در هر طبقه وارد نشده است.",
      });
    if (data.type === "Apartment" && !data.geoLocation)
      ctx.addIssue({
        code: "custom",
        path: ["geoLocation"],
        message: "موقعیت جغرافیایی وارد نشده است.",
      });
  });

export type _Property = z.infer<typeof PropertySchema>;
