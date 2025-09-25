export type prevState =
  | {
      ack?: number;
      errors: {
        firstName: string;
        lastName: string;
        phone: string;
        password: string;
        acceptedRules: string;
      };
      values: {
        firstName: string;
        lastName: string;
        phone: string;
        password: string;
        acceptedRules: boolean;
      };
    }
  | undefined;

export type PrevStateProfile =
  | {
      errors: {
        firstName: string;
        lastName: string;
        phone: string;
        password: string;
        email: string;
      };
      values: {
        firstName: string;
        lastName: string;
        phone: string;
        password: string;
        email: string;
        job: string;
      };
      ack?: number;
    }
  | undefined;
