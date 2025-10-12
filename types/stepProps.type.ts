import { ChangeEvent } from "react";
import { type Property } from "./Property.type";

export type StepProps = {
  data: Property;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
  errors?: {[key in keyof Property ]:string}
};

export type LocationSelector = {
  onSetLocation?: (lat: number, lng: number) => void;
  zoom?: number;
  lat?: number;
  lng?: number;
};
