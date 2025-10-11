import { type UserInputFields } from "@/schemas/user.schema";

export type prevState =
  | {
      ack?: number;
      errors: { [key in keyof UserInputFields]: string };
      values: UserInputFields;
    }
  | undefined;
