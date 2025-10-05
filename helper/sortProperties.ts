import { Property } from "@prisma/client";
import { SortBy } from "@/types/sortBy.type";

export function sortProperties(properties: Property[], sortBy: SortBy) {
  if (sortBy === "newest")
    properties = properties.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  if (sortBy === "high-price")
    properties = properties.sort(
      (a, b) =>
        Number(b.mortgage_value + b.rent_value * BigInt(10)) -
        Number(a.mortgage_value + a.rent_value * BigInt(10))
    );
  if (sortBy === "low-price")
    properties = properties.sort(
      (a, b) =>
        Number(a.mortgage_value + a.rent_value * BigInt(10)) -
        Number(b.mortgage_value + b.rent_value * BigInt(10))
    );
  return properties;
}
