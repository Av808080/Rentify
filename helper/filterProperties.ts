import { Property } from "@prisma/client";
import { SearchParams } from "@/types/filterOption.type";

export function filterProperties(
  properties: Property[],
  searchParams: SearchParams
) {
  if (!searchParams?.sort_by) searchParams.sort_by = "newest";
  if (searchParams.sort_by === "newest")
    properties = properties.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  if (searchParams.sort_by === "high-price")
    properties = properties.sort(
      (a, b) =>
        Number(b.mortgage_value + b.rent_value * BigInt(10)) -
        Number(a.mortgage_value + a.rent_value * BigInt(10))
    );
  if (searchParams.sort_by === "low-price")
    properties = properties.sort(
      (a, b) =>
        Number(a.mortgage_value + a.rent_value * BigInt(10)) -
        Number(b.mortgage_value + b.rent_value * BigInt(10))
    );

  if (searchParams?.just_image_ads)
    properties = properties.filter((p) => p.imageUrls.at(0));
  if (searchParams?.city === "Tehran")
    properties = properties.filter((p) => p.city === "Tehran");
  if (searchParams?.city === "Karaj")
    properties = properties.filter((p) => p.city === "Karaj");
  if (searchParams?.max_area)
    properties = properties.filter((p) => p.area < +searchParams.max_area);
  if (searchParams?.min_area)
    properties = properties.filter((p) => p.area > +searchParams.min_area);
  if (searchParams?.max_mortgage_value)
    properties = properties.filter(
      (p) => p.mortgage_value < +searchParams.max_mortgage_value
    );
  if (searchParams?.min_mortgage_value)
    properties = properties.filter(
      (p) => p.mortgage_value > +searchParams.min_mortgage_value
    );
  if (searchParams?.max_rent_value)
    properties = properties.filter(
      (p) => p.rent_value < +searchParams.max_rent_value
    );
  if (searchParams?.min_rent_value)
    properties = properties.filter(
      (p) => p.rent_value > +searchParams.min_rent_value
    );
  if (searchParams?.number_of_bedrooms)
    properties = properties.filter(
      (p) => p.number_of_bedrooms === +searchParams.number_of_bedrooms
    );
  if (searchParams?.type) {
    if (typeof searchParams.type === "string")
      properties = properties.filter((p) => p.type === searchParams.type);
    else
      properties = properties.filter((p) => searchParams.type.includes(p.type));
  }
  return properties;
}
