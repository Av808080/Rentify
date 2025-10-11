import { ZodError, flattenError } from "zod";

export function convertZodErrorsToString(errors: ZodError) {
  const err: Record<string, string[]> = flattenError(errors).fieldErrors;
  let strErrors = {};
  for (const [key, value] of Object.entries(err))
    strErrors = { ...strErrors, [key]: value.at(0) };
  return strErrors;
}
