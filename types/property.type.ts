import { z } from "zod";
import { PropertySchema } from "@/schemas/property.schema";

export type Property = z.infer<typeof PropertySchema>;
