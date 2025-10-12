import { ZodError, flattenError } from "zod";

export function convertZodErrorsToString(errors: ZodError) {
  const zodFiledErrors: Record<string, string[]> =
    flattenError(errors).fieldErrors;
  let strErrors = {};
  for (const [key, value] of Object.entries(zodFiledErrors))
    strErrors = { ...strErrors, [key]: `* ${value.at(0)}` };
  return strErrors;
}
