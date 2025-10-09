import { ChangeEvent } from "react";
import { Prisma } from "@prisma/client";

export type Data = Omit<
  Omit<Prisma.PropertyCreateInput, "facilities">,
  "imageUrls"
> & {
  facilities: string[];
  imageUrls: string[];
};

export type StepProps = {
  data: Data;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
};

export type LocationSelector = {
  onSetLocation?: (lat: number, lng: number) => void;
  zoom?:number
  lat?: number;
  lng?: number;
};
