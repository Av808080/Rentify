export type SortBy = "newest" | "high-price" | "low-price";

export type PropertyType = "Apartment" | "Villa" | "Villa_Apartment";

export type FilterOptions = {
  max_rent_value: number | string;
  min_rent_value: number | string;
  max_mortgage_value: number | string;
  min_mortgage_value: number | string;
  city: "Tehran" | "Karaj" | "";
  just_image_ads: boolean;
  max_area: number | string;
  min_area: number | string;
  number_of_bedrooms: number;
  type: PropertyType[] | PropertyType;
};

export type SearchParams = FilterOptions & {
  sort_by: SortBy;
};
