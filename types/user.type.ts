type Role = "User" |"Admin"

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  address: string;
  email: string;
  job: string;
  avatar: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
};
